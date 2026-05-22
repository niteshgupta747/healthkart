import React, { useState, useCallback } from 'react';

const Nav = ({ onNavigate = () => {}, user = null, admin = null, doctor = null, page = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleMenu = useCallback(() => setIsOpen(prev => !prev), []);
  const handleNavigation = useCallback((target) => {
    onNavigate(target);
    setIsOpen(false);
  }, [onNavigate]);

  if (page === 'appointment') {
    return null;
  }

  return (
    <nav className="bg-blue-600 text-white shadow-lg w-full">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 h-full">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Logo" className="h-16" />
            
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block flex-1">
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => handleNavigation('home')}
                className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('appointment')}
                className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              >
                Appointments
              </button>
              {!user && !admin && !doctor ? (
                <button
                  type="button"
                  onClick={() => handleNavigation('login')}
                  className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  Login / Signup
                </button>
              ) : admin ? (
                <button
                  type="button"
                  onClick={() => handleNavigation('admin-dashboard')}
                  className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  Admin Dashboard
                </button>
              ) : doctor ? (
                <button
                  type="button"
                  onClick={() => handleNavigation('doctor-dashboard')}
                  className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  Doctor Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavigation('logout')}
                  className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  Logout
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNavigation('doctors')}
                className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              >
                Doctors
              </button>
              {user && (
                <button
                  type="button"
                  onClick={() => handleNavigation('profile')}
                  className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  Profile
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNavigation('appointment')}
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md text-sm font-bold transition duration-200 transform hover:scale-105"
              >
                📅 Book Appointment
              </button>
            </div>
          </div>

          {/* Welcome message */}
          {(user || admin || doctor) && (
            <div className="hidden lg:flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 text-sm text-white">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-lg font-semibold text-white">
                {user?.fullName?.charAt(0).toUpperCase() || admin?.name?.charAt(0).toUpperCase() || doctor?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="text-sm text-slate-100">Welcome back</p>
                <p className="font-semibold text-white">{user?.fullName || admin?.name || doctor?.name}</p>
              </div>
            </div>
          )}

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={handleToggleMenu}
              className="bg-blue-600 inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-200"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {user && (
              <div className="mb-3 rounded-2xl bg-white/10 p-3 text-sm text-white">
                <p className="text-sm text-slate-100">Welcome back</p>
                <p className="font-semibold">{user.fullName}</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => handleNavigation('home')}
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('appointment')}
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
            >
              Appointments
            </button>
            {!user && !admin && !doctor ? (
              <button
                type="button"
                onClick={() => handleNavigation('login')}
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
              >
                Login / Signup
              </button>
            ) : admin ? (
              <button
                type="button"
                onClick={() => handleNavigation('admin-dashboard')}
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
              >
                Admin Dashboard
              </button>
            ) : doctor ? (
              <button
                type="button"
                onClick={() => handleNavigation('doctor-dashboard')}
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
              >
                Doctor Dashboard
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavigation('logout')}
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
              >
                Logout
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavigation('doctors')}
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
            >
              Doctors
            </button>
            {user && (
              <button
                type="button"
                onClick={() => handleNavigation('profile')}
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
              >
                Profile
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavigation('appointment')}
              className="w-full bg-green-500 hover:bg-green-600 block px-3 py-2 rounded-md text-base font-bold transition duration-200 text-left mt-2"
            >
              📅 Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default React.memo(Nav);
