import React from 'react';

const Login = ({ page = 'login', onNavigate = () => {} }) => {
  const isSignup = page === 'signup';

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-4xl rounded-[32px] border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="bg-blue-600 p-10 text-white md:flex md:flex-col md:justify-center md:px-12">
            <div className="mb-8">
              <p className="uppercase tracking-[0.3em] text-sm text-blue-200">Patient Access</p>
              <h2 className="mt-4 text-4xl font-bold">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
              <p className="mt-4 text-slate-200 text-sm leading-relaxed">
                {isSignup ? 'Register with your details to book appointments quickly.' : 'Sign in to manage appointments, doctors, and hospital services.'}
              </p>
            </div>

            <div className="rounded-full bg-slate-700/20 p-1">
              <div className="flex items-center gap-1 rounded-full bg-slate-700/10 p-1">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition ${isSignup ? 'text-slate-300 hover:bg-slate-700/40' : 'bg-white text-blue-700'}`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition ${isSignup ? 'bg-white text-blue-700' : 'text-slate-300 hover:bg-slate-700/40'}`}
                >
                  Signup
                </button>
              </div>
            </div>
          </div>

          <div className="p-10 sm:p-12">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-slate-900">{isSignup ? 'Sign Up' : 'Login'}</h3>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
              >
                Back Home
              </button>
            </div>

            <form className="space-y-6">
              {isSignup && (
                <div>
                  <label className="block text-sm font-medium text-slate-700">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700">Email</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {isSignup && (
                <div>
                  <label className="block text-sm font-medium text-slate-700">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Re-enter your password"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700"
              >
                {isSignup ? 'Create Account' : 'Login'}
              </button>
            </form>

            {!isSignup ? (
              <p className="mt-6 text-center text-sm text-slate-500">
                Don’t have an account?{' '}
                <button type="button" onClick={() => onNavigate('signup')} className="font-semibold text-blue-600 hover:text-blue-700">
                  Sign up
                </button>
              </p>
            ) : (
              <p className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{' '}
                <button type="button" onClick={() => onNavigate('login')} className="font-semibold text-blue-600 hover:text-blue-700">
                  Login
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
