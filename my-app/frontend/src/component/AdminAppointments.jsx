import React from 'react';

const AdminAppointments = ({
  loading,
  appointments = [],
  rescheduleInputs = {},
  onApprove,
  onCancel,
  onReschedule,
  onRescheduleInputChange,
}) => {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-2xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Recent Appointments</h2>
          <p className="mt-2 text-sm text-slate-600">Latest bookings created by users and guests.</p>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
          {loading ? 'Loading...' : `${appointments.length} records`}
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Doctor</th>
              <th className="px-4 py-3 font-semibold">Department</th>
              <th className="px-4 py-3 font-semibold">Date / Time</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan="7" className="px-4 py-6 text-center text-slate-500">
                  Loading appointments...
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-6 text-center text-slate-500">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((appointment) => {
                const reschedule = rescheduleInputs[appointment._id] || { date: '', time: '' };
                return (
                  <tr key={appointment._id} className="hover:bg-slate-50">
                    <td className="px-4 py-4 text-slate-800">{appointment.name}</td>
                    <td className="px-4 py-4 text-slate-700">{appointment.email}</td>
                    <td className="px-4 py-4 text-slate-700">{appointment.doctor}</td>
                    <td className="px-4 py-4 text-slate-700">{appointment.department}</td>
                    <td className="px-4 py-4 text-slate-700">{appointment.date} · {appointment.time}</td>
                    <td className="px-4 py-4 text-slate-700 capitalize">{appointment.status || 'pending'}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-2">
                        {(appointment.status === 'pending' || appointment.status === 'rescheduled') && (
                          <button
                            type="button"
                            onClick={() => onApprove(appointment._id)}
                            className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white hover:bg-green-700"
                          >
                            Approve
                          </button>
                        )}
                        {appointment.status !== 'cancelled' && (
                          <button
                            type="button"
                            onClick={() => onCancel(appointment._id)}
                            className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                          >
                            Cancel
                          </button>
                        )}
                        <div className="grid gap-2">
                          <input
                            type="date"
                            value={reschedule.date}
                            onChange={(e) => onRescheduleInputChange(appointment._id, 'date', e.target.value)}
                            className="w-full rounded-2xl border border-slate-300 px-2 py-1 text-xs"
                          />
                          <input
                            type="time"
                            value={reschedule.time}
                            onChange={(e) => onRescheduleInputChange(appointment._id, 'time', e.target.value)}
                            className="w-full rounded-2xl border border-slate-300 px-2 py-1 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => onReschedule(appointment._id)}
                            className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            Reschedule
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(AdminAppointments);
