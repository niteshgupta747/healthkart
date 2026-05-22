const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  reports: [
    {
      type: {
        type: String,
        trim: true,
        default: 'Report',
      },
      title: {
        type: String,
        trim: true,
      },
      notes: {
        type: String,
        trim: true,
      },
      date: {
        type: String,
        trim: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  consultationHistory: [
    {
      doctor: {
        type: String,
        trim: true,
      },
      department: {
        type: String,
        trim: true,
      },
      date: {
        type: String,
        trim: true,
      },
      notes: {
        type: String,
        trim: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', userSchema);
