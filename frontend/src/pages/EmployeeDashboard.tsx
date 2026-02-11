import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, X } from 'lucide-react';
import api from '../services/api';

const EmployeeDashboard: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [leaveBalance, setLeaveBalance] = useState<any>({});
    const [recentLeaves, setRecentLeaves] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [leaveForm, setLeaveForm] = useState({
        leaveType: 'Casual',
        startDate: '',
        endDate: '',
        reason: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch leaves
            const leavesRes = await api.get('/leave/my-leaves');
            setRecentLeaves(leavesRes.data);

            // Get fresh user profile for balance
            const profileRes = await api.get('/employee/getEmployeeProfile');
            setLeaveBalance(profileRes.data.leaveBalance);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApplyLeave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Calculate number of days
            const start = new Date(leaveForm.startDate);
            const end = new Date(leaveForm.endDate);
            const diffTime = Math.abs(end.getTime() - start.getTime());
            const numberOfDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

            if (numberOfDays <= 0) {
                alert('End date must be after start date');
                setIsSubmitting(false);
                return;
            }

            const payload = {
                ...leaveForm,
                numberOfDays
            };

            await api.post('/leave/apply', payload);
            alert('Leave applied successfully!');
            setIsModalOpen(false);
            setLeaveForm({ leaveType: 'Casual', startDate: '', endDate: '', reason: '' }); // Reset form
            fetchDashboardData(); // Refresh data
        } catch (error: any) {
            console.error('Error applying leave:', error);
            alert(error.response?.data?.message || 'Failed to apply leave');
        } finally {
            setIsSubmitting(false);
        }
    };

    const LeaveCard = ({ type, count, color }: { type: string, count: number, color: string }) => (
        <div className={`p-6 rounded-2xl bg-${color}-50 dark:bg-${color}-900/10 border border-${color}-100 dark:border-${color}-900/30`}>
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-${color}-100 dark:bg-${color}-900/30 text-${color}-600 dark:text-${color}-400`}>
                    <Calendar size={24} />
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${color}-100 text-${color}-700 dark:bg-${color}-900/30 dark:text-${color}-400`}>
                    Available
                </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{count}</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 capitalize">{type} Leave</p>
        </div>
    );

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Welcome back, {user?.name?.split(' ')[0]}! 👋
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Here's what's happening with your account today.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            View Profile
                        </button>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30"
                        >
                            Apply Leave
                        </button>
                    </div>
                </header>

                {/* Leave Balances Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <LeaveCard type="Casual" count={leaveBalance?.casual || 0} color="blue" />
                    <LeaveCard type="Sick" count={leaveBalance?.sick || 0} color="red" />
                    <LeaveCard type="Festival" count={leaveBalance?.festival || 0} color="purple" />
                    <LeaveCard type="Bereavement" count={leaveBalance?.bereavement || 0} color="gray" />
                </div>

                {/* Recent Activity Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Leave Requests</h2>
                        <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase font-medium text-gray-500 dark:text-gray-400">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-lg">Type</th>
                                    <th className="px-6 py-4">Duration</th>
                                    <th className="px-6 py-4">Dates</th>
                                    <th className="px-6 py-4">Reason</th>
                                    <th className="px-6 py-4 rounded-tr-lg">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {recentLeaves.length > 0 ? (
                                    recentLeaves.map((leave: any) => (
                                        <tr key={leave._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {leave.leaveType}
                                            </td>
                                            <td className="px-6 py-4">
                                                {leave.numberOfDays} days
                                            </td>
                                            <td className="px-6 py-4">
                                                {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 truncate max-w-xs " title={leave.reason}>
                                                {leave.reason}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                                    ${leave.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                                        leave.status === 'Rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                                            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                                                    {leave.status === 'Approved' && <CheckCircle size={12} className="mr-1" />}
                                                    {leave.status === 'Rejected' && <XCircle size={12} className="mr-1" />}
                                                    {leave.status === 'Pending' && <Clock size={12} className="mr-1" />}
                                                    {leave.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full mb-3">
                                                    <Calendar size={24} className="text-gray-400" />
                                                </div>
                                                <p className="font-medium">No leave requests found</p>
                                                <p className="text-sm mt-1">Start by applying for leave using the button above.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Leave Application Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl transform transition-all">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Apply for Leave</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleApplyLeave} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Leave Type</label>
                                <select
                                    value={leaveForm.leaveType}
                                    onChange={(e) => setLeaveForm({ ...leaveForm, leaveType: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 outline-none"
                                >
                                    <option value="Casual">Casual Leave</option>
                                    <option value="Sick">Sick Leave</option>
                                    <option value="Festival">Festival Leave</option>
                                    <option value="Bereavement">Bereavement Leave</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={leaveForm.startDate}
                                        onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={leaveForm.endDate}
                                        onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 outline-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={leaveForm.reason}
                                    onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
                                    placeholder="Why do you need leave?"
                                />
                            </div>
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center disabled:opacity-70"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployeeDashboard;
