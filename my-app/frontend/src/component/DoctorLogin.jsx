import React, { useState } from 'react';
import { postData } from '../api/client';

const DoctorLogin = ({ onNavigate = () => {}, onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await postData('/api/auth/doctor-login', formData);
      onLogin(response.doctor);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-4xl rounded-[32px] border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="bg-blue-600 p-10 text-white md:flex md:flex-col md:justify-center md:px-12">
            <div className="mb-8">
              <p className="uppercase tracking-[0.3em] text-sm text-blue-200">Doctor Access</p>
              <h2 className="mt-4 text-4xl font-bold">Welcome Doctor</h2>
              <p className="mt-4 text-slate-200 text-sm leading-relaxed">
                Use your doctor credentials to view appointments and add patient reports.
              </p>
            </div>
            <div className="rounded-full bg-slate-700/20 p-1">
              <div className="flex items-center gap-1 rounded-full bg-slate-700/10 p-1">
                <button
                  type="button"
                  onClick={() => onNavigate('doctor-login')}
                  className="flex-1 rounded-full px-4 py-3 text-sm font-semibold transition bg-white text-blue-700"
                >
                  Doctor Login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('admin-login')}
                  className="flex-1 rounded-full px-4 py-3 text-sm font-semibold transition text-slate-300 hover:bg-slate-700/40"
                >
                  Admin Login
                </button>
              </div>
            </div>
          </div>

          <div className="p-10 sm:p-12">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-slate-900">Doctor Login</h3>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
              >
                Back Home
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Email</label>
                <input
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  type="email"
                  placeholder="name@hospital.com"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <input
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
              Return to{' '}
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Patient Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorLogin;