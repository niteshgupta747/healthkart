import React, { useState } from 'react';
import { postData } from '../api/client';

const AdminLogin = ({ onNavigate = () => {}, onAdminAuth = () => {} }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!email || !password) {
      setError('Please enter your admin email and password.');
      return;
    }

    setLoading(true);

    try {
      const data = await postData('/api/admin/login', { email, password });
      setMessage(data.message || 'Admin login successful.');
      setTimeout(() => onAdminAuth(data.admin), 300);
    } catch (err) {
      let errorMessage = 'An unexpected error occurred. Please try again.';
      if (err.message.includes('fetch')) {
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (err.message.includes('Invalid admin credentials')) {
        errorMessage = 'Admin email or password is incorrect.';
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="bg-slate-900 p-10 text-white md:flex md:flex-col md:justify-center md:px-12">
            <div className="mb-8">
              <p className="uppercase tracking-[0.3em] text-sm text-slate-400">Admin Access</p>
              <h2 className="mt-4 text-4xl font-bold">Admin Login</h2>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Sign in with your administrator credentials to access the dashboard and manage the system.
              </p>
            </div>
          </div>

          <div className="p-10 sm:p-12">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-slate-900">Admin Sign In</h3>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
              >
                Back to User Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="admin@healthkart.com"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Enter admin password"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}
              {message && <p className="text-sm text-green-600">{message}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {loading ? 'Signing in...' : 'Login as Admin'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
