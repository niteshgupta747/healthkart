import React from 'react';

const Appointment = ({ onBack = () => {} }) => {
  return (
    <section id="appointment" className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Appointment Booking</p>
                <h2 className="text-4xl font-bold mt-4 text-slate-900">Book Your Consultation</h2>
              </div>
              <button
                type="button"
                onClick={onBack}
                className="rounded-full border border-blue-600 bg-white px-4 py-2 text-sm font-semibold text-blue-600 transition duration-200 hover:bg-blue-50"
              >
                Back to Home
              </button>
            </div>
            <p className="mt-4 text-slate-600 text-lg">
              Choose a specialist, pick a preferred date, and reserve your slot instantly. Our team will confirm your appointment right away.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-100 p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900">Trusted doctors</h3>
                <p className="mt-2 text-slate-600 text-sm">Experienced specialists across departments to provide expert care.</p>
              </div>
              <div className="rounded-3xl bg-blue-50 p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900">Quick confirmation</h3>
                <p className="mt-2 text-slate-600 text-sm">We confirm appointments fast so you can plan your visit with confidence.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-xl">
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700">Patient Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Select Department</label>
                <select className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Pediatrics</option>
                  <option>Orthopedics</option>
                  <option>Gynecology</option>
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred Date</label>
                  <input
                    type="date"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred Time</label>
                  <input
                    type="time"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
