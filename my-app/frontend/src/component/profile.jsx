import React, { useEffect, useState } from 'react';
import { getData, postData } from '../api/client';

const Profile = ({ user, onBack = () => {} }) => {
  const [profile, setProfile] = useState(user || {});
  const [reportType, setReportType] = useState('Lab Test');
  const [reportTitle, setReportTitle] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0, 10));
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const userId = profile?.id || profile?._id || user?.id || user?._id || 'N/A';
  const fullName = profile?.fullName || 'Patient';
  const email = profile?.email || 'Not available';

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id && !user?._id) return;
      try {
        const data = await getData(`/api/users/${user.id || user._id}`);
        setProfile(data.user || user);
      } catch (err) {
        setProfile(user);
      }
    };

    fetchProfile();
  }, [user]);

  const handleSaveReport = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!reportType || !reportTitle || !reportNotes) {
      setError('Please fill all report fields.');
      return;
    }

    setSaving(true);
    try {
      const data = await postData(`/api/users/${user.id || user._id}/reports`, {
        type: reportType,
        title: reportTitle,
        notes: reportNotes,
        date: reportDate,
      });
      setProfile(data.user);
      setMessage('Report saved successfully.');
      setReportTitle('');
      setReportNotes('');
    } catch (err) {
      setError(err.message || 'Failed to save report.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="bg-blue-600 p-10 text-white">
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Back to Home
          </button>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-200">Patient Profile</p>
              <h1 className="mt-4 text-4xl font-bold">{fullName}</h1>
              <p className="mt-3 max-w-xl text-slate-200">Welcome to your dashboard. Book appointments and manage your user profile easily.</p>
            </div>
            <div className="rounded-3xl bg-white/10 px-6 py-5 text-center text-white shadow-lg backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Profile Status</p>
              <p className="mt-3 text-3xl font-bold">Active</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Your Details</h2>
            <ul className="mt-5 space-y-4 text-slate-700">
              <li><span className="font-semibold">Name:</span> {fullName}</li>
              <li><span className="font-semibold">Email:</span> {email}</li>
              <li><span className="font-semibold">User ID:</span> {userId}</li>
              <li><span className="font-semibold">Reports:</span> {profile.reports?.length || 0}</li>
              <li><span className="font-semibold">Consultations:</span> {profile.consultationHistory?.length || 0}</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-100 p-6 shadow-sm lg:col-span-2">
            <h2 className="text-xl font-semibold text-slate-900">Add a New Report or Test</h2>
            <form onSubmit={handleSaveReport} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="Lab Test">Lab Test</option>
                    <option value="Medical Report">Medical Report</option>
                    <option value="Prescription">Prescription</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Date</label>
                  <input
                    type="date"
                    value={reportDate}
                    onChange={(e) => setReportDate(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Title</label>
                <input
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  type="text"
                  placeholder="Example: Blood Test Results"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Notes</label>
                <textarea
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  rows={4}
                  placeholder="Enter details for this report or test."
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}
              {message && <p className="text-sm text-green-600">{message}</p>}

              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {saving ? 'Saving report...' : 'Save Report'}
              </button>
            </form>
          </div>
        </div>

        <div className="grid gap-6 p-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Recent Reports</h2>
            {profile.reports?.length > 0 ? (
              <ul className="mt-5 space-y-4 text-slate-700">
                {profile.reports.slice(0, 5).map((report, index) => (
                  <li key={index} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-500">{report.date || 'No date'} · {report.type}</p>
                    <p className="mt-2 font-semibold text-slate-900">{report.title}</p>
                    <p className="mt-1 text-slate-600">{report.notes}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-slate-600">No reports or tests have been saved yet.</p>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Consultation History</h2>
            {profile.consultationHistory?.length > 0 ? (
              <ul className="mt-5 space-y-4 text-slate-700">
                {profile.consultationHistory.slice(-5).reverse().map((entry, index) => (
                  <li key={index} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-500">{entry.date || 'Date not available'} · {entry.department}</p>
                    <p className="mt-2 font-semibold text-slate-900">{entry.doctor}</p>
                    <p className="mt-1 text-slate-600">{entry.notes}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-slate-600">No consultation history found yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
