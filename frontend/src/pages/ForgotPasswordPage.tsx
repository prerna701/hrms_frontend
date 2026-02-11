import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email.trim()) {
            setError('Email is required');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Password reset requested for:', email);
        setIsLoading(false);
        setIsSuccess(true);
    };

    const handleBackToLogin = () => {
        navigate('/login');
    };

    if (isSuccess) {
        return (
            <AuthLayout title="Check Your Email" subtitle="Password reset link sent">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
                        <CheckCircle className="text-green-600 dark:text-green-400" size={32} />
                    </div>
                    <h1 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                        Check Your Email
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                        We've sent a password reset link to <strong>{email}</strong>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-8">
                        Didn't receive the email? Check your spam folder or try again.
                    </p>
                    <button
                        onClick={handleBackToLogin}
                        className="w-full py-2.5 px-4 rounded-lg font-medium text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center"
                    >
                        <ArrowLeft size={18} className="mr-2" />
                        Back to Login
                    </button>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout title="Reset Your Password" subtitle="We'll help you get back in">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-4">
                    <Mail className="text-purple-600 dark:text-purple-400" size={24} />
                </div>
                <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                    Forgot Password?
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                    Enter your email and we'll send you a reset link
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Email Input */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 dark:text-gray-400">
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError('');
                            }}
                            className={`block w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border transition-colors duration-300 outline-none focus:ring-2 focus:ring-offset-1 ${error
                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30'
                                    : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500/30'
                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
                            placeholder="you@example.com"
                        />
                    </div>
                    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 px-4 rounded-lg font-medium text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Sending reset link...
                        </div>
                    ) : (
                        'Send Reset Link'
                    )}
                </button>

                {/* Back to Login */}
                <button
                    type="button"
                    onClick={handleBackToLogin}
                    className="w-full py-2.5 px-4 rounded-lg font-medium text-sm border transition-colors duration-300 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center"
                >
                    <ArrowLeft size={18} className="mr-2" />
                    Back to Login
                </button>
            </form>
        </AuthLayout>
    );
};

export default ForgotPasswordPage;
