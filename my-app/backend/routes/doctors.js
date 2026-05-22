const express = require('express');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    return res.json({ doctors });
  } catch (error) {
    console.error('Fetch doctors error:', error);
    return res.status(500).json({ message: 'Server error fetching doctors.' });
  }
});

router.post('/', async (req, res) => {
  const { name, specialty, study, image } = req.body;

  if (!name || !specialty || !study) {
    return res.status(400).json({ message: 'Please provide doctor name, specialty, and study.' });
  }

  try {
    const doctor = await Doctor.create({ name, specialty, study, image: image || '' });
    return res.status(201).json({ doctor });
  } catch (error) {
    console.error('Add doctor error:', error);
    return res.status(500).json({ message: 'Server error creating doctor.' });
  }
});

router.get('/appointments', async (req, res) => {
  const { doctor } = req.query;

  if (!doctor) {
    return res.status(400).json({ message: 'Doctor name is required.' });
  }

  try {
    const appointments = await Appointment.find({
      doctor,
      status: { $in: ['approved', 'paid', 'rescheduled'] },
    }).sort({ date: 1, time: 1 });
    return res.json({ appointments });
  } catch (error) {
    console.error('Fetch appointments error:', error);
    return res.status(500).json({ message: 'Server error fetching appointments.' });
  }
});

router.post('/add-report', async (req, res) => {
  const { appointmentId, userId, type, title, notes, date } = req.body;

  if (!userId || !title || !notes) {
    return res.status(400).json({ message: 'User ID, title, and notes are required.' });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const report = {
      type: type || 'Report',
      title,
      notes,
      date: date || new Date().toISOString().split('T')[0],
      createdAt: new Date(),
    };

    user.reports.unshift(report);
    await user.save();

    if (appointmentId) {
      const appointment = await Appointment.findById(appointmentId);
      if (appointment) {
        appointment.report = {
          ...report,
          doctor: appointment.doctor,
        };
        await appointment.save();
      }
    }

    return res.json({ message: 'Report added successfully.', reports: user.reports });
  } catch (error) {
    console.error('Add report error:', error);
    return res.status(500).json({ message: 'Server error adding report.' });
  }
});

module.exports = router;
