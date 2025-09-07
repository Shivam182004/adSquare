import React from 'react';
import { Home, Search, Plus, User, ChartBarDecreasing } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();
    return (
        <footer className="bg-white border-t border-gray-200 fixed bottom-0 w-full md:hidden">
            <div className="max-w-md mx-auto px-4">
                <div className="flex justify-between items-center py-3">
                    {/* Home Button */}
                    <button 
                        className="flex flex-col items-center justify-center text-indigo-600"
                        onClick={() => navigate('/home')}
                    >
                        <Home className="h-5 w-5" />
                        <span className="text-xs mt-1">Home</span>
                    </button>
                    
                    {/* Search Button */}
                    <button 
                        className="flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600"
                        onClick={() => navigate('/search')}
                    >
                        <Search className="h-5 w-5" />
                        <span className="text-xs mt-1">Search</span>
                    </button>
                    
                    {/* Create Button */}
                    <button 
                        className="flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600"
                        onClick={() => navigate('/create')}
                    >
                        <Plus className="h-5 w-5" />
                        <span className="text-xs mt-1">Create</span>
                    </button>
                    
                    {/* Campaign Button */}
                    <button 
                        className="flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600"
                        onClick={() => navigate('/campaign')}
                    >
                        <ChartBarDecreasing className="h-5 w-5" />
                        <span className="text-xs mt-1">Campaign</span>
                    </button>

                    {/* Profile Button */}
                    <button 
                        className="flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600"
                        onClick={() => navigate('/profile')}
                    >
                        <User className="h-5 w-5" />
                        <span className="text-xs mt-1">Profile</span>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
