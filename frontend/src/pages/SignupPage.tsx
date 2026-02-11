import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, UserPlus, User, Phone, Building, Briefcase, Calendar as CalendarIcon, MapPin, Upload } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const SignupPage: React.FC = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        joiningDate: '',
        location: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    });
    const [profilePic, setProfilePic] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setProfilePic(e.target.files[0]);
        }
    };

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Phone number must be 10 digits';

        if (!formData.department) newErrors.department = 'Please select a department';
        if (!formData.designation) newErrors.designation = 'Please select a designation';
        if (!formData.joiningDate) newErrors.joiningDate = 'Joining date is required';
        if (!formData.location) newErrors.location = 'Location is required';

        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';

        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);

        try {
            const data = new FormData();
            data.append('name', formData.fullName);
            data.append('email', formData.email);
            data.append('password', formData.password);
            data.append('phoneNumber', formData.phone);
            data.append('department', formData.department);
            data.append('designation', formData.designation);
            data.append('joiningDate', formData.joiningDate);
            data.append('location', formData.location);
            if (profilePic) {
                data.append('profilePic', profilePic);
            }

            await api.post('/auth/register', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            alert('Signup successful! Please login.');
            navigate('/login');
        } catch (error: any) {
            console.error('Signup error:', error);
            alert(error.response?.data?.message || 'Signup failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout title="Start Your Journey" subtitle="Join our team and grow together">
            <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 mb-2">
                    <UserPlus className="text-green-600 dark:text-green-400" size={20} />
                </div>
                <h1 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">Create Account</h1>
                <p className="text-xs text-gray-600 dark:text-gray-300">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                {/* Full Name */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <User size={16} />
                        </div>
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange}
                            className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.fullName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="John Doe" />
                    </div>
                    {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <Mail size={16} />
                        </div>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange}
                            className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="you@example.com" />
                    </div>
                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <Phone size={16} />
                        </div>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                            className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="1234567890" />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>

                {/* Department & Designation (Row) */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Department</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                                <Building size={16} />
                            </div>
                            <select name="department" value={formData.department} onChange={handleInputChange}
                                className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.department ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}>
                                <option value="">Select</option>
                                <option value="HR">HR</option>
                                <option value="IT">IT</option>
                                <option value="Sales">Sales</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Finance">Finance</option>
                                <option value="Operations">Operations</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Designation</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                                <Briefcase size={16} />
                            </div>
                            <select name="designation" value={formData.designation} onChange={handleInputChange}
                                className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.designation ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}>
                                <option value="">Select</option>
                                <option value="Manager">Manager</option>
                                <option value="Developer">Developer</option>
                                <option value="Designer">Designer</option>
                                <option value="QA">QA</option>
                                <option value="HR">HR</option>
                                <option value="Sales">Sales</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Joining Date & Location (Row) */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Joining Date</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                                <CalendarIcon size={16} />
                            </div>
                            <input type="date" name="joiningDate" value={formData.joiningDate} onChange={handleInputChange}
                                className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.joiningDate ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Location</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                                <MapPin size={16} />
                            </div>
                            <input type="text" name="location" value={formData.location} onChange={handleInputChange}
                                className={`block w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.location ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="City, Country" />
                        </div>
                    </div>
                </div>

                {/* Profile Picture */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Profile Picture (Optional)</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <Upload size={16} />
                        </div>
                        <input type="file" accept="image/*" onChange={handleFileChange}
                            className="block w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                    </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <Lock size={16} />
                        </div>
                        <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleInputChange}
                            className={`block w-full pl-9 pr-10 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="Create password" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-gray-500">
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">
                            <Lock size={16} />
                        </div>
                        <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange}
                            className={`block w-full pl-9 pr-10 py-2 text-sm rounded-lg border outline-none focus:ring-2 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-700 text-gray-900 dark:text-white`} placeholder="Confirm password" />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-gray-500">
                            {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
                </div>

                {/* Terms */}
                <div className="space-y-2">
                    <div className="flex items-start">
                        <input type="checkbox" id="agreeToTerms" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleInputChange}
                            className="w-4 h-4 mt-0.5 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-blue-600" />
                        <label htmlFor="agreeToTerms" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                            I agree to the <a href="/terms" className="text-blue-600 hover:underline">Terms</a> and <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>
                        </label>
                    </div>
                    {errors.agreeToTerms && <p className="text-xs text-red-500">{errors.agreeToTerms}</p>}
                </div>

                <button type="submit" disabled={isLoading}
                    className="w-full py-2 px-4 rounded-lg font-medium text-sm text-white bg-green-600 hover:bg-green-700 transition-colors transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed">
                    {isLoading ? <div className="flex items-center justify-center"><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>Creating...</div> : 'Create Account'}
                </button>

                <div className="text-center pt-1">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                        Already have an account? <button type="button" onClick={() => navigate('/login')} className="font-medium text-blue-600 hover:underline">Sign in</button>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
};

export default SignupPage;
