
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">StageFlow AI</span>
        </div>
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="text-sm font-medium text-blue-600">Dashboard</a>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900">Projects</a>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900">Subscription</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
