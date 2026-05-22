const express = require('express');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

const router = express.Router();
const adminCredentials = (process.env.ADMIN_CREDENTIALS || 'admin@healthkart.com:Admin123!,superadmin@healthkart.com:Admin456!')
  .split(',')
  .map((entry) => {
    const [email, password] = entry.split(':');
    return {
      email: email?.trim().toLowerCase(),
      password: password?.trim(),
    };
  })
  .filter((admin) => admin.email && admin.password);
const adminIds = (process.env.ADMIN_IDS || 'admin-1,admin-2').split(',').map((id) => id.trim());

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide admin email and password.' });
  }

  const matchedIndex = adminCredentials.findIndex(
    (admin) => admin.email === email.toLowerCase() && admin.password === password
  );

  if (matchedIndex === -1) {
    return res.status(401).json({ message: 'Invalid admin credentials.' });
  }

  return res.json({
    message: 'Admin login successful.',
    admin: {
      id: adminIds[matchedIndex] || `admin-${matchedIndex + 1}`,
      email: adminCredentials[matchedIndex].email,
      name: 'Administrator',
    },
  });
});

router.get('/stats', async (req, res) => {
  try {
    const users = await User.countDocuments();
    const appointments = await Appointment.countDocuments();
    const doctors = await Doctor.countDocuments();
    return res.json({ users, appointments, doctors });
  } catch (error) {
    console.error('Admin stats error:', error);
    return res.status(500).json({ message: 'Server error while loading stats.' });
  }
});

router.get('/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    return res.json({ appointments });
  } catch (error) {
    console.error('Admin appointments error:', error);
    return res.status(500).json({ message: 'Server error while loading appointments.' });
  }
});

module.exports = router;
