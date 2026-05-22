import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold text-white">HealthKart</h3>
            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
              Reliable healthcare management system for seamless patient care and hospital operations. Book appointments, manage profiles, and access medical services with ease.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <p className="mt-3 text-slate-400 text-sm">support@healthkart.com</p>
            <p className="mt-1 text-slate-400 text-sm">+91 98765 43210</p>
            <p className="mt-1 text-slate-400 text-sm">123 Health Avenue, Mumbai</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white">Follow Us</h4>
            <div className="mt-4 flex items-center gap-4">
              <button type="button" aria-label="Twitter" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-500">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.3 4.3 0 001.88-2.37 8.6 8.6 0 01-2.72 1.04 4.28 4.28 0 00-7.3 3.9 12.13 12.13 0 01-8.8-4.46 4.28 4.28 0 001.33 5.72 4.26 4.26 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.28 4.28 0 01-1.93.07 4.28 4.28 0 003.99 2.97A8.6 8.6 0 012 19.54 12.13 12.13 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.35-.02-.53A8.35 8.35 0 0022.46 6z" />
                </svg>
              </button>
              <button type="button" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-slate-700">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M22 5.5a8.6 8.6 0 01-2.46.67 4.3 4.3 0 001.88-2.37 8.6 8.6 0 01-2.72 1.05 4.28 4.28 0 00-7.3 3.9A12.13 12.13 0 013 4.86a4.28 4.28 0 001.33 5.72 4.26 4.26 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.28 4.28 0 01-1.93.07 4.28 4.28 0 003.99 2.97A8.6 8.6 0 012 19.54 12.13 12.13 0 008.29 21C15.84 21 20 14.74 20 8.32c0-.18 0-.35-.01-.52A7.14 7.14 0 0022 5.5z" />
                </svg>
              </button>
              <button type="button" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-slate-700">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.4 2.85 8.13 6.81 9.47.5.09.68-.22.68-.5 0-.24-.01-.88-.01-1.72-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.1-1.45-1.1-1.45-.9-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.88 1.52 2.3 1.08 2.86.83.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85.004 1.7.11 2.5.32 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.66.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .28.18.6.69.5A9.96 9.96 0 0022 12c0-5.5-4.46-9.96-9.96-9.96z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-slate-500 text-sm">
          © 2026 HealthKart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
