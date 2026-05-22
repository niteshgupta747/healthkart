import React from 'react';

const LoginSelector = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Choose Login Type
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Select how you want to log in
          </p>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('login')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Patient Login / Signup
          </button>
          <button
            onClick={() => onNavigate('doctor-login')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Doctor Login
          </button>
          <button
            onClick={() => onNavigate('admin-login')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSelector;