require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const appointmentRoutes = require('./routes/appointments');
const doctorRoutes = require('./routes/doctors');
const userRoutes = require('./routes/users');
const createSampleUser = require('./seed/sampleUser');

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000,http://localhost:3001')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const startServer = async () => {
  try {
    await connectDB();
    if (process.env.SEED_SAMPLE_DATA === 'true') {
      await createSampleUser();
    }

    app.use(express.json());
    app.use(
      cors({
        origin: allowedOrigins,
      })
    );

    app.use('/api/auth', authRoutes);
    app.use('/api/admin', adminRoutes);
    app.use('/api/appointments', appointmentRoutes);
    app.use('/api/doctors', doctorRoutes);
    app.use('/api/users', userRoutes);

    app.get('/api/health', (req, res) => {
      res.json({ status: 'ok' });
    });

    app.listen(PORT, () => {
      console.log(`Backend server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Database startup failed:', error);
    process.exit(1);
  }
};

startServer();
