import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const BG_IMAGE_URL = 'https://www.salesgush.com/wp-content/uploads/2023/10/human-resources-concept-with-hand.jpg';

interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
    children,
    title = "Join Our Community",
    subtitle = "Connect with like-minded professionals"
}) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Check for saved theme preference
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        const newDarkMode = !isDarkMode;
        setIsDarkMode(newDarkMode);

        if (newDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    return (
        <div
            className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'
                }`}
            style={{
                backgroundImage: `url(${BG_IMAGE_URL})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}
        >
            {/* Background Overlay */}
            <div className={`fixed inset-0 transition-colors duration-300 ${isDarkMode
                ? 'bg-gray-900/85 backdrop-blur-sm'
                : 'bg-white/75 backdrop-blur-sm'
                }`} style={{ zIndex: 0 }} />

            {/* Dark Mode Toggle */}
            <button
                onClick={toggleDarkMode}
                className={`fixed top-4 right-4 z-50 p-2.5 rounded-full transition-all duration-300 ${isDarkMode
                    ? 'bg-gray-800 text-yellow-300 hover:bg-gray-700'
                    : 'bg-white text-gray-800 hover:bg-gray-100 shadow-sm'
                    }`}
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Main Container */}
            <div
                className={`relative w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ${isDarkMode
                    ? 'bg-gray-800 border border-gray-700'
                    : 'bg-white border border-gray-200'
                    }`}
                style={{ zIndex: 10 }}
            >
                <div className="flex flex-col lg:flex-row">

                    {/* Left Side - Dynamic Form Content */}
                    <div className="w-full lg:w-1/2 p-6 md:p-8">
                        <div className="max-w-sm mx-auto">
                            {children}
                        </div>
                    </div>

                    {/* Right Side - Static Image Section with Animations */}
                    <div className="w-full lg:w-1/2 relative overflow-hidden min-h-[300px] lg:min-h-[600px]">
                        <div className="absolute inset-0">
                            <img
                                src={BG_IMAGE_URL}
                                alt="HRMS illustration"
                                className="w-full h-full object-cover animate-subtle-zoom"
                            />

                            {/* Animated Gradient Overlays */}
                            <div className={`absolute inset-0 animate-gradient-shift ${isDarkMode
                                ? 'bg-gradient-to-br from-blue-900/60 via-purple-900/50 to-pink-900/60'
                                : 'bg-gradient-to-br from-blue-500/40 via-purple-500/30 to-pink-500/40'
                                }`} />

                            {/* Backdrop Filter Effect */}
                            <div className="absolute inset-0 backdrop-blur-[2px]" />

                            {/* Bottom Gradient */}
                            <div className={`absolute inset-0 ${isDarkMode
                                ? 'bg-gradient-to-t from-black/70 via-transparent to-transparent'
                                : 'bg-gradient-to-t from-white/50 via-transparent to-transparent'
                                }`} />

                            {/* Animated Floating Shapes */}
                            <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" />
                            <div className="absolute bottom-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-float-delayed" />
                        </div>

                        {/* Text Overlay with Animation */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 animate-fade-in-up">
                            <div className="text-center text-white">
                                <h2 className="text-xl font-bold mb-2 drop-shadow-lg">
                                    {title}
                                </h2>
                                <p className="text-sm opacity-90 drop-shadow-md">
                                    {subtitle}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Animations */}
            <style>{`
        @keyframes subtle-zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes gradient-shift {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-20px) translateX(10px); }
          66% { transform: translateY(-10px) translateX(-10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(15px) translateX(-15px); }
          66% { transform: translateY(5px) translateX(15px); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-subtle-zoom {
          animation: subtle-zoom 20s ease-in-out infinite;
        }
        
        .animate-gradient-shift {
          animation: gradient-shift 8s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }
      `}</style>
        </div>
    );
};

export default AuthLayout;
