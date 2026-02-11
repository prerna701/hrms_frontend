import React, { useState, useEffect } from 'react';
import { Users, Calendar, CheckSquare, LogOut, Search, Filter, Bell, Menu, X, Check, Trash2, Shield, User as UserIcon, Clock, XCircle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    designation: string;
    isApproved: boolean;
}

interface Leave {
    _id: string;
    employeeId: {
        name: string;
        email: string;
    };
    leaveType: string;
    startDate: string;
    endDate: string;
    numberOfDays: number;
    reason: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

const AdminDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalEmployees: 0,
        pendingApprovals: 0,
        pendingLeaves: 0
    });
    const [employees, setEmployees] = useState<User[]>([]);
    const [leaves, setLeaves] = useState<Leave[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetchDashboardData();
    }, [activeTab]);

    const fetchDashboardData = async () => {
        try {
            setIsLoading(true);

            // Always fetch employees for stats and overview
            const usersResponse = await api.get('/employee/getAllEmployees');
            const allUsers = usersResponse.data;
            setEmployees(allUsers);

            // Fetch leaves if needed (or for stats)
            // In a real app we might optimize this, but for now fetch all to get stats 
            const leavesResponse = await api.get('/leave/all');
            const allLeaves = leavesResponse.data;
            setLeaves(allLeaves);

            setStats({
                totalEmployees: allUsers.length,
                pendingApprovals: allUsers.filter((u: User) => !u.isApproved).length,
                pendingLeaves: allLeaves.filter((l: Leave) => l.status === 'Pending').length
            });

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApproveEmployee = async (id: string) => {
        if (!confirm('Are you sure you want to approve this employee?')) return;
        try {
            await api.patch(`/employee/approveEmployee/${id}`);
            alert('Employee approved successfully');
            fetchDashboardData();
        } catch (error: any) {
            console.error('Error approving employee:', error);
            alert(error.response?.data?.message || 'Failed to approve employee');
        }
    };

    const handleDeleteEmployee = async (id: string) => {
        if (!confirm('Are you sure you want to delete this employee? This action cannot be undone.')) return;
        try {
            await api.delete(`/employee/deleteEmployee/${id}`);
            alert('Employee deleted successfully');
            fetchDashboardData();
        } catch (error: any) {
            console.error('Error deleting employee:', error);
            alert(error.response?.data?.message || 'Failed to delete employee');
        }
    };

    const handleProcessLeave = async (id: string, status: 'Approved' | 'Rejected') => {
        if (!confirm(`Are you sure you want to ${status.toLowerCase()} this leave request?`)) return;
        try {
            await api.patch(`/leave/process/${id}`, { status });
            alert(`Leave ${status.toLowerCase()} successfully`);
            fetchDashboardData();
        } catch (error: any) {
            console.error('Error processing leave:', error);
            alert(error.response?.data?.message || 'Failed to process leave');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const UserCard = ({ user }: { user: User }) => (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow relative group">
            <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${user.role === 'Admin' ? 'bg-gradient-to-tr from-purple-500 to-pink-600' : 'bg-gradient-to-tr from-blue-500 to-cyan-600'
                    }`}>
                    {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{user.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.designation || 'No Designation'}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${user.isApproved
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                    {user.isApproved ? 'Active' : 'Pending'}
                </span>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-sm text-gray-500">
                <span className="truncate max-w-[120px]" title={user.department}>{user.department || 'General'}</span>

                <div className="flex items-center space-x-2">
                    {!user.isApproved && (
                        <button
                            onClick={() => handleApproveEmployee(user._id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                            title="Approve User"
                        >
                            <Check size={16} />
                        </button>
                    )}
                    <button
                        onClick={() => handleDeleteEmployee(user._id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete User"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );

    const LeaveRow = ({ leave }: { leave: Leave }) => (
        <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <td className="px-6 py-4">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold text-xs mr-3">
                        {leave.employeeId?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{leave.employeeId?.name || 'Unknown User'}</div>
                        <div className="text-xs text-gray-500">{leave.employeeId?.email}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 capitalize">{leave.leaveType}</td>
            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                <div className="text-xs text-gray-400">({leave.numberOfDays} days)</div>
            </td>
            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate" title={leave.reason}>{leave.reason}</td>
            <td className="px-6 py-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                    ${leave.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        leave.status === 'Rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                    {leave.status}
                </span>
            </td>
            <td className="px-6 py-4 text-right">
                {leave.status === 'Pending' && (
                    <div className="flex items-center justify-end space-x-2">
                        <button
                            onClick={() => handleProcessLeave(leave._id, 'Approved')}
                            className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                            title="Approve"
                        >
                            <CheckCircle size={18} />
                        </button>
                        <button
                            onClick={() => handleProcessLeave(leave._id, 'Rejected')}
                            className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                            title="Reject"
                        >
                            <XCircle size={18} />
                        </button>
                    </div>
                )}
            </td>
        </tr>
    );

    const filteredEmployees = employees.filter(user => {
        if (activeTab === 'approvals') return !user.isApproved;
        if (activeTab === 'employees') return user.isApproved;
        return true; // overview shows all
    });

    const renderContent = () => {
        if (activeTab === 'leaves') {
            return (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase font-medium text-gray-500 dark:text-gray-400">
                                <tr>
                                    <th className="px-6 py-4">Employee</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Duration</th>
                                    <th className="px-6 py-4">Reason</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {leaves.length > 0 ? (
                                    leaves.map(leave => (
                                        <LeaveRow key={leave._id} leave={leave} />
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">No leave requests found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployees.length > 0 ? (
                    filteredEmployees.map(user => (
                        <UserCard key={user._id} user={user} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No {activeTab === 'approvals' ? 'pending approvals' : 'employees'} found
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            HRMS Admin
                        </h1>
                    </div>

                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'overview' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                        >
                            <Users size={20} />
                            <span className="font-medium">Overview</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('employees')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'employees' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                        >
                            <UserIcon size={20} />
                            <span className="font-medium">Employees</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('leaves')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'leaves' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                        >
                            <Calendar size={20} />
                            <span className="font-medium">Leaves</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('approvals')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'approvals' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                        >
                            <CheckSquare size={20} />
                            <span className="font-medium">Approvals</span>
                        </button>
                    </nav>

                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300">
                {/* Topbar */}
                <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 px-4 flex items-center justify-between">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                    >
                        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <div className="flex-1 max-w-xl mx-4 hidden md:block">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search employees, leaves, approvals..."
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 relative rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 cursor-pointer flex items-center justify-center text-white font-bold">A</div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                    <Users size={24} />
                                </div>
                                <span className="text-sm font-medium text-green-500 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">+12%</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.totalEmployees}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Employees</p>
                        </div>

                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                    <CheckSquare size={24} />
                                </div>
                                <span className="text-sm font-medium text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-full">Action Needed</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.pendingApprovals}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Pending Approvals</p>
                        </div>

                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                    <Calendar size={24} />
                                </div>
                                <span className="text-sm font-medium text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">Today</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.pendingLeaves}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Pending Leaves</p>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                                {activeTab === 'overview' ? 'All Employees' : activeTab}
                            </h2>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <Filter size={16} />
                                <span>Filter</span>
                            </button>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            </div>
                        ) : (
                            renderContent()
                        )}
                    </div>
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
