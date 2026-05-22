const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json({ user });
  } catch (error) {
    console.error('Fetch user profile error:', error);
    return res.status(500).json({ message: 'Server error fetching user profile.' });
  }
});

router.post('/:id/reports', async (req, res) => {
  const { type, title, notes, date } = req.body;

  if (!type || !title || !notes) {
    return res.status(400).json({ message: 'Please provide report type, title, and notes.' });
  }

  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.reports.unshift({
      type,
      title,
      notes,
      date: date || new Date().toISOString().slice(0, 10),
      createdAt: new Date(),
    });

    await user.save();

    const updatedUser = user.toObject();
    delete updatedUser.password;

    return res.json({ message: 'Report saved successfully.', user: updatedUser });
  } catch (error) {
    console.error('Save report error:', error);
    return res.status(500).json({ message: 'Server error saving report.' });
  }
});

module.exports = router;
