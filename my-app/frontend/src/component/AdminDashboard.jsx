import React, { useEffect, useState } from 'react';
import { getData, postData } from '../api/client';
import AdminAppointments from './AdminAppointments';

const AdminDashboard = ({ admin, onLogout = () => {} }) => {
  const [stats, setStats] = useState({ users: 0, appointments: 0, doctors: 0 });
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorLoading, setDoctorLoading] = useState(true);
  const [error, setError] = useState('');
  const [doctorError, setDoctorError] = useState('');
  const [doctorMessage, setDoctorMessage] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [study, setStudy] = useState('');
  const [image, setImage] = useState('');
  const [doctorFormLoading, setDoctorFormLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusError, setStatusError] = useState('');
  const [rescheduleInputs, setRescheduleInputs] = useState({});

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      const appointmentsData = await getData('/api/admin/appointments');
      setAppointments(appointmentsData.appointments || []);
    } catch (err) {
      setError(err.message || 'Unable to refresh appointments.');
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    setStatusError('');
    setStatusMessage('');

    try {
      const result = await postData(`/api/appointments/${appointmentId}/status`, { status });
      setAppointments((prevAppointments) =>
        prevAppointments.map((appt) => (appt._id === appointmentId ? result.appointment : appt))
      );
      setStatusMessage(`Appointment ${status} successfully.`);
    } catch (err) {
      setStatusError(err.message || 'Unable to update appointment status.');
    }
  };

  const rescheduleAppointment = async (appointmentId) => {
    const input = rescheduleInputs[appointmentId] || {};
    setStatusError('');
    setStatusMessage('');

    if (!input.date || !input.time) {
      setStatusError('Please choose a reschedule date and time.');
      return;
    }

    try {
      const result = await postData(`/api/appointments/${appointmentId}/reschedule`, {
        date: input.date,
        time: input.time,
      });
      setAppointments((prevAppointments) =>
        prevAppointments.map((appt) => (appt._id === appointmentId ? result.appointment : appt))
      );
      setStatusMessage('Appointment rescheduled successfully.');
      setRescheduleInputs((prev) => ({ ...prev, [appointmentId]: { date: '', time: '' } }));
    } catch (err) {
      setStatusError(err.message || 'Unable to reschedule appointment.');
    }
  };

  const handleRescheduleInput = (appointmentId, field, value) => {
    setRescheduleInputs((prev) => ({
      ...prev,
      [appointmentId]: {
        ...(prev[appointmentId] || {}),
        [field]: value,
      },
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, appointmentsData, doctorsData] = await Promise.all([
          getData('/api/admin/stats'),
          getData('/api/admin/appointments'),
          getData('/api/doctors'),
        ]);

        setStats({
          users: statsData.users || 0,
          appointments: statsData.appointments || 0,
          doctors: statsData.doctors || 0,
        });
        setAppointments(appointmentsData.appointments || []);
        setDoctors(doctorsData.doctors || []);
      } catch (err) {
        setError(err.message || 'Unable to load admin data.');
        setDoctorError(err.message || 'Unable to load doctor data.');
      } finally {
        setLoading(false);
        setDoctorLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Admin Dashboard</p>
              <h1 className="mt-4 text-4xl font-bold text-slate-900">Welcome back, {admin?.name || 'Administrator'}</h1>
              <p className="mt-3 text-slate-600">Manage appointments, monitor patients, and review backend activity.</p>
              <p className="mt-2 text-sm text-slate-500">Admin ID: {admin?.id || 'admin-1'} | Email: {admin?.email || 'admin@healthkart.com'}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-full border border-slate-300 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">Users</p>
            <p className="mt-5 text-5xl font-bold text-slate-900">{loading ? '...' : stats.users}</p>
            <p className="mt-3 text-slate-600">Total registered patients.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">Appointments</p>
            <p className="mt-5 text-5xl font-bold text-slate-900">{loading ? '...' : stats.appointments}</p>
            <p className="mt-3 text-slate-600">Total appointments booked.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">Doctors</p>
            <p className="mt-5 text-5xl font-bold text-slate-900">{doctorLoading ? '...' : stats.doctors}</p>
            <p className="mt-3 text-slate-600">Doctors available in the system.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">Status</p>
            <p className="mt-5 text-5xl font-bold text-slate-900">Active</p>
            <p className="mt-3 text-slate-600">System running normally.</p>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {doctorError && <p className="text-sm text-red-600">{doctorError}</p>}
        {statusError && <p className="text-sm text-red-600">{statusError}</p>}
        {statusMessage && <p className="text-sm text-green-600">{statusMessage}</p>}

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Add Doctor Card</p>
              <h2 className="mt-4 text-3xl font-bold text-slate-900">Create a Doctor Profile</h2>
              <p className="mt-2 text-slate-600">New doctors created here appear in patient doctor cards automatically.</p>
            </div>
          </div>

          <form onSubmit={async (e) => {
              e.preventDefault();
              setDoctorError('');
              setDoctorMessage('');

              if (!doctorName || !specialty || !study) {
                setDoctorError('Please fill name, specialty, and study details.');
                return;
              }

              setDoctorFormLoading(true);
              try {
                const response = await postData('/api/doctors', {
                  name: doctorName,
                  specialty,
                  study,
                  image,
                });
                
                if (response.doctor) {
                  setDoctors([response.doctor, ...doctors]);
                  setDoctorMessage('Doctor added successfully.');
                  setDoctorName('');
                  setSpecialty('Cardiology');
                  setStudy('');
                  setImage('');
                  setStats(prev => ({ ...prev, doctors: prev.doctors + 1 }));
                }
              } catch (err) {
                setDoctorError(err.message || 'Unable to add doctor.');
                console.error('Add doctor error:', err);
              } finally {
                setDoctorFormLoading(false);
              }
            }}
            className="mt-8 grid gap-6 lg:grid-cols-4"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700">Doctor Name</label>
              <input
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                type="text"
                placeholder="Enter doctor name"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Specialty</label>
              <input
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                type="text"
                placeholder="e.g. Cardiology"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Study</label>
              <input
                value={study}
                onChange={(e) => setStudy(e.target.value)}
                type="text"
                placeholder="e.g. MD Cardiology, AIIMS Delhi"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Image URL</label>
              <input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                type="text"
                placeholder="Optional image URL"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="lg:col-span-4">
              {doctorError && <p className="text-sm text-red-600">{doctorError}</p>}
              {doctorMessage && <p className="text-sm text-green-600">{doctorMessage}</p>}
              <button
                type="submit"
                disabled={doctorFormLoading}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {doctorFormLoading ? 'Adding Doctor...' : 'Add Doctor Card'}
              </button>
            </div>
          </form>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
          <h3 className="text-xl font-semibold text-slate-900">Current Doctors</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(doctorLoading ? Array.from({ length: 3 }) : doctors).map((doctor, index) => (
              <div key={doctor?._id || doctor?.id || index} className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900">{doctor?.name || 'Loading...'}</h4>
                <p className="mt-2 text-slate-600">{doctor?.specialty || 'Specialty'}</p>
                <p className="mt-1 text-sm text-slate-500">{doctor?.study || 'Study details'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Appointments</h2>
            <p className="mt-1 text-sm text-slate-600">Refresh to load the latest booking records.</p>
          </div>
          <button
            type="button"
            onClick={fetchAppointments}
            className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Refresh Appointments
          </button>
        </div>

        <AdminAppointments
          loading={loading}
          appointments={appointments}
          rescheduleInputs={rescheduleInputs}
          onApprove={(id) => updateAppointmentStatus(id, 'approved')}
          onCancel={(id) => updateAppointmentStatus(id, 'cancelled')}
          onReschedule={rescheduleAppointment}
          onRescheduleInputChange={handleRescheduleInput}
        />
      </div>
    </section>
  );
};

export default AdminDashboard;
