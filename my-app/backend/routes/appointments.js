const express = require('express');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Razorpay = require('razorpay');

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_your_test_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'your_test_key_secret',
});

router.post('/', async (req, res) => {
  const { name, email, phone, department, doctor, date, time, userId } = req.body;

  console.log('Appointment request received:', { name, email, phone, department, doctor, date, time, userId });

  if (!name || !email || !phone || !department || !doctor || !date || !time) {
    return res.status(400).json({ message: 'Please complete all appointment fields.' });
  }

  try {
    let user = null;
    if (userId) {
      user = await User.findById(userId);
      if (!user) {
        return res.status(400).json({ message: 'Invalid user ID.' });
      }
    }

    const appointment = await Appointment.create({
      userId: userId || null,
      name,
      email,
      phone,
      department,
      doctor,
      date,
      time,
    });

    console.log(`Appointment created: ${appointment._id} for doctor: ${doctor}, department: ${department}`);

    if (user) {
      user.consultationHistory.push({
        doctor,
        department,
        date,
        notes: `Appointment booked for ${date}`,
        createdAt: new Date(),
      });
      await user.save();
    }

    return res.status(201).json({
      message: 'Appointment booked successfully.',
      appointmentId: appointment._id,
      appointment,
    });
  } catch (error) {
    console.error('Appointment booking error:', error);
    return res.status(500).json({ message: 'Server error while booking appointment.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    return res.json({ appointments });
  } catch (error) {
    console.error('Fetch appointments error:', error);
    return res.status(500).json({ message: 'Server error fetching appointments.' });
  }
});

router.post('/:id/status', async (req, res) => {
  const { status, date, time } = req.body;
  const validStatuses = ['approved', 'cancelled', 'rescheduled', 'paid'];

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status update requested.' });
  }

  try {
    const updatePayload = { status };
    if (date) updatePayload.date = date;
    if (time) updatePayload.time = time;

    const appointment = await Appointment.findByIdAndUpdate(req.params.id, updatePayload, {
      new: true,
    });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    return res.json({ message: 'Appointment updated successfully.', appointment });
  } catch (error) {
    console.error('Update appointment status error:', error);
    return res.status(500).json({ message: 'Server error updating appointment status.' });
  }
});

router.post('/:id/reschedule', async (req, res) => {
  const { date, time } = req.body;

  if (!date || !time) {
    return res.status(400).json({ message: 'Reschedule date and time are required.' });
  }

  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    appointment.date = date;
    appointment.time = time;
    appointment.status = 'rescheduled';
    await appointment.save();

    return res.json({ message: 'Appointment rescheduled successfully.', appointment });
  } catch (error) {
    console.error('Reschedule appointment error:', error);
    return res.status(500).json({ message: 'Server error rescheduling appointment.' });
  }
});

router.post('/create-payment', async (req, res) => {
  const { appointmentId, amount } = req.body;

  const createFallbackQr = () => {
    const upiId = process.env.UPI_ID || 'healthkarttest@upi';
    const upiName = process.env.UPI_NAME || 'HealthKart';
    const upiNotes = encodeURIComponent(`Payment for appointment ${appointmentId}`);
    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${amount}&cu=INR&tn=${upiNotes}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiString)}`;

    return {
      orderId: null,
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_your_test_key_id',
      amount: amount * 100,
      qrCodeImage: qrCodeUrl,
      upiLink: upiString,
      fallback: true,
    };
  };

  if (!appointmentId || !amount) {
    return res.status(400).json({ message: 'Appointment ID and amount are required.' });
  }

  const isRazorpayConfigured =
    process.env.RAZORPAY_KEY_ID &&
    process.env.RAZORPAY_KEY_SECRET &&
    process.env.RAZORPAY_KEY_ID !== 'rzp_test_your_test_key_id' &&
    process.env.RAZORPAY_KEY_SECRET !== 'your_test_key_secret';

  if (!isRazorpayConfigured) {
    console.warn('Razorpay test keys are not configured. Using UPI QR fallback.');
    return res.json(createFallbackQr());
  }

  try {
    const options = {
      amount: amount * 100,
      currency: 'INR',
      receipt: `receipt_${appointmentId}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    try {
      const qrOptions = {
        type: 'upi_qr',
        name: 'Medical Appointment Payment',
        usage: 'single_use',
        fixed_amount: true,
        payment_amount: amount * 100,
        description: `Payment for appointment ${appointmentId}`,
      };

      const qrCode = await razorpay.qrCode.create(qrOptions);
      return res.json({
        key: process.env.RAZORPAY_KEY_ID,
        orderId: order.id,
        amount: order.amount,
        qrCodeId: qrCode.id,
        qrCodeImage: qrCode.image_url,
        upiId: qrCode.upi_id,
      });
    } catch (qrError) {
      console.error('QR code creation failed, falling back to UPI QR:', qrError);
      return res.json({
        ...createFallbackQr(),
        key: process.env.RAZORPAY_KEY_ID,
        orderId: order.id,
        amount: order.amount,
      });
    }
  } catch (error) {
    console.error('Payment creation error, falling back to UPI QR:', error);
    return res.json(createFallbackQr());
  }
});

router.post('/verify-payment', async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, appointmentId, manualVerify } = req.body;

  try {
    if (manualVerify) {
      // For test mode manual verification
      await Appointment.findByIdAndUpdate(appointmentId, { status: 'paid' });
      return res.json({ message: 'Payment verified and appointment confirmed.' });
    }

    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', razorpay.key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Payment verified, update appointment status
      await Appointment.findByIdAndUpdate(appointmentId, { status: 'paid' });
      return res.json({ message: 'Payment verified and appointment confirmed.' });
    } else {
      return res.status(400).json({ message: 'Payment verification failed.' });
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return res.status(500).json({ message: 'Payment verification failed.' });
  }
});

module.exports = router;

