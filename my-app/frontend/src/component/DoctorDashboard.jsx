import React, { useCallback, useEffect, useState } from 'react';
import { getData, postData } from '../api/client';

const DoctorDashboard = ({ doctor, onLogout }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [reportForm, setReportForm] = useState({ title: '', notes: '', date: '' });

  const fetchAppointments = useCallback(async () => {
    if (!doctor?.name) {
      setAppointments([]);
      setLoading(false);
      return;
    }

    try {
      const response = await getData(`/api/doctors/appointments?doctor=${encodeURIComponent(doctor.name)}`);
      setAppointments(response.appointments);
    } catch (err) {
      setError('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  }, [doctor?.name]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleAddReport = async (e) => {
    e.preventDefault();
    if (!selectedAppointment) return;

    try {
      await postData('/api/doctors/add-report', {
        appointmentId: selectedAppointment._id,
        userId: selectedAppointment.userId,
        title: reportForm.title,
        notes: reportForm.notes,
        date: reportForm.date || new Date().toISOString().split('T')[0],
      });
      alert('Report added successfully');
      setReportForm({ title: '', notes: '', date: '' });
      setSelectedAppointment(null);
    } catch (err) {
      alert('Failed to add report');
    }
  };

  const refreshAppointments = () => {
    setLoading(true);
    fetchAppointments();
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-lg text-gray-700">Welcome, Dr. {doctor.name}</span>
            <button
              onClick={onLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Your Appointments</h2>
            <button
              onClick={refreshAppointments}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>

          {error && <div className="text-red-600 mb-4">{error}</div>}

          {appointments.length === 0 ? (
            <p className="text-gray-500">No appointments found.</p>
          ) : (
            <div className="space-y-4">
              {appointments.map((appt) => (
                <div key={appt._id} className="border rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{appt.name}</p>
                    <p className="text-sm text-gray-600">{appt.email} | {appt.phone}</p>
                    <p className="text-sm text-gray-600">{appt.date} at {appt.time}</p>
                    <p className="text-sm text-gray-600">Status: {appt.status}</p>
                  </div>
                  <button
                    onClick={() => setSelectedAppointment(appt)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                  >
                    Add Report
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedAppointment && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Add Report for {selectedAppointment.name}</h3>
            <form onSubmit={handleAddReport} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={reportForm.title}
                  onChange={(e) => setReportForm({ ...reportForm, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <textarea
                  required
                  rows={4}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={reportForm.notes}
                  onChange={(e) => setReportForm({ ...reportForm, notes: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <input
                  type="date"
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={reportForm.date}
                  onChange={(e) => setReportForm({ ...reportForm, date: e.target.value })}
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                  Add Report
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAppointment(null)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
