import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { getData, postData } from '../api/client';
import { doctors as staticDoctors, departments } from '../data/doctors';

const AppointmentForm = ({ user = null, onBack = () => {}, selectedDoctor: selectedDoctorProp = '', selectedDepartment: selectedDepartmentProp = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(selectedDepartmentProp || 'Cardiology');
  const [selectedDoctor, setSelectedDoctor] = useState(selectedDoctorProp || '');
  const [doctorsList, setDoctorsList] = useState(staticDoctors);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [appointmentId, setAppointmentId] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');
  const [razorpayOrderId, setRazorpayOrderId] = useState(null);
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.fullName || '');
      setEmail(user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (selectedDepartmentProp) {
      setDepartment(selectedDepartmentProp);
    }
  }, [selectedDepartmentProp]);

  useEffect(() => {
    if (selectedDoctorProp) {
      setSelectedDoctor(selectedDoctorProp);
    }
  }, [selectedDoctorProp]);

  // Reset selected doctor when department changes
  useEffect(() => {
    setSelectedDoctor(''); // Reset to empty, will be set by the next useEffect
  }, [department]);

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await getData('/api/doctors');
        if (data.doctors && data.doctors.length > 0) {
          setDoctorsList(data.doctors);
          if (!selectedDoctorProp) {
            setSelectedDoctor((currentDoctor) => currentDoctor || data.doctors[0].name);
          }
        }
      } catch (err) {
        // keep static doctors as fallback
      }
    };

    loadDoctors();
  }, [selectedDoctorProp]);

  const doctorsInDepartment = useMemo(
    () => doctorsList.filter(doc => doc.specialty === department),
    [department, doctorsList]
  );

  useEffect(() => {
    if (doctorsInDepartment.length > 0) {
      // Reset selected doctor when department changes
      const currentDoctorExists = doctorsInDepartment.some(doc => doc.name === selectedDoctor);
      if (!currentDoctorExists) {
        setSelectedDoctor(doctorsInDepartment[0].name);
      }
    }
  }, [doctorsInDepartment, selectedDoctor]);

  const handleDoctorSelect = useCallback(
    (doctorName) => {
      setSelectedDoctor(doctorName);
    },
    []
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (appointmentBooked || loading) {
      return;
    }

    setError('');
    setMessage('');

    if (!name || !email || !phone || !department || !selectedDoctor || !date || !time) {
      setError('Please complete all appointment fields.');
      return;
    }

    setLoading(true);

    try {
      const data = await postData('/api/appointments', {
        name,
        email,
        phone,
        department,
        doctor: selectedDoctor,
        date,
        time,
        userId: user?.id || null,
      });

      setMessage('Appointment booked successfully. Please complete payment to confirm your booking.');
      setAppointmentId(data.appointmentId);
      setAppointmentBooked(true);
      setShowPayment(true);
      setError('');
    } catch (err) {
      let errorMessage = 'Failed to book appointment. Please try again.';
      if (err.message.includes('fetch')) {
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (err.message.includes('complete all')) {
        errorMessage = 'Please fill in all required fields.';
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = async () => {
    setPaymentStatus('checking');
    try {
      // For test mode, we'll manually verify
      await postData('/api/appointments/verify-payment', {
        appointmentId,
        manualVerify: true,
      });
      setMessage('Payment verified! Appointment confirmed.');
      setShowPayment(false);
      setQrCodeUrl('');
      setPaymentStatus('paid');
    } catch (err) {
      setError('Payment verification failed. Please try again.');
      setPaymentStatus('pending');
    }
  };

  const handlePayment = async () => {
    const amount = 500; // Example amount in rupees
    if (!appointmentId) {
      setError('Please book an appointment before starting payment.');
      return;
    }

    setError('');
    try {
      const response = await postData('/api/appointments/create-payment', { appointmentId, amount });
      setRazorpayOrderId(response.orderId || null);

      if (response.orderId) {
        if (!window.Razorpay) {
          if (response.qrCodeImage) {
            setQrCodeUrl(response.qrCodeImage);
            setPaymentStatus('pending');
            setMessage('Razorpay checkout could not load. Scan the QR code to complete payment.');
            return;
          }

          setError('Razorpay checkout could not load. Please refresh the page and try again.');
          return;
        }

        setMessage('Razorpay checkout opened. Complete payment to confirm your booking.');
        setPaymentStatus('checkout');

        const options = {
          key: response.key || 'rzp_test_your_test_key_id',
          amount: response.amount,
          currency: 'INR',
          name: 'HealthKart',
          description: 'Appointment Booking Payment',
          order_id: response.orderId,
          prefill: {
            name: user?.fullName || name,
            email: user?.email || email,
            contact: user?.phone || phone,
          },
          handler: async (paymentResponse) => {
            try {
              await postData('/api/appointments/verify-payment', {
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                appointmentId,
              });
              setMessage('Payment successful! Appointment confirmed.');
              setShowPayment(false);
              setQrCodeUrl('');
              setPaymentStatus('paid');
            } catch (err) {
              setError('Payment verification failed.');
            }
          },
          theme: {
            color: '#3399cc',
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        return;
      }

      if (response.qrCodeImage) {
        setQrCodeUrl(response.qrCodeImage);
        setPaymentStatus('pending');
        setMessage('Scan the QR code to complete payment.');
      }
    } catch (err) {
      setError('Failed to initiate payment.');
    }
  };

  return (
    <section id="appointment" className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Appointment Booking</p>
                <h2 className="text-4xl font-bold mt-4 text-slate-900">Book Your Consultation</h2>
                {selectedDoctor && (
                  <p className="mt-2 text-sm text-slate-600">
                    Selected doctor: <span className="font-semibold text-slate-900">{selectedDoctor}</span> ({department})
                  </p>
                )}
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
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700">Patient Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="name@example.com"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Select Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Select Doctor</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {doctorsInDepartment.map((doctor) => (
                    <button
                      key={doctor.id}
                      type="button"
                      onClick={() => handleDoctorSelect(doctor.name)}
                      className={`p-4 rounded-2xl border-2 transition duration-200 text-left ${
                        selectedDoctor === doctor.name
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-300 bg-white hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                          {doctor.name.split(' ')[1]?.[0] || 'D'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-slate-900 text-sm">{doctor.name}</h4>
                          <p className="text-xs text-slate-600 truncate">{doctor.study.split(',')[0]}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred Date</label>
                  <input
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    type="date"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred Time</label>
                  <input
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    type="time"
                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}
              {message && <p className="text-sm text-green-600">{message}</p>}

              {showPayment && (
                <div className="mt-4 p-4 border rounded-lg bg-gray-50">
                  {!qrCodeUrl && !razorpayOrderId && (
                    <button
                      type="button"
                      onClick={handlePayment}
                      className="w-full rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-green-700"
                    >
                      Pay Rs. 500 to Confirm
                    </button>
                  )}

                  {razorpayOrderId && (
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-4">Razorpay Payment Started</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        A Razorpay checkout window should now be open. Complete the payment there.
                      </p>
                      <p className="text-sm text-slate-700">If the popup did not appear, please allow popups in your browser.</p>
                    </div>
                  )}

                  {qrCodeUrl && (
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-4">Scan QR Code to Pay Rs. 500</h3>
                      <img src={qrCodeUrl} alt="Payment QR Code" className="mx-auto mb-4" />
                      <p className="text-sm text-gray-600 mb-4">
                        Scan this QR code with any UPI app (Google Pay, PhonePe, Paytm, etc.) to complete payment.
                      </p>
                      <button
                        type="button"
                        onClick={handleVerifyPayment}
                        className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700"
                      >
                        {paymentStatus === 'checking' ? 'Checking...' : 'I have completed the payment'}
                      </button>
                      {paymentStatus === 'checking' && (
                        <p className="mt-2 text-sm text-blue-600">
                          Please wait while we verify your payment...
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || appointmentBooked}
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {appointmentBooked ? 'Appointment Booked' : loading ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(AppointmentForm);
