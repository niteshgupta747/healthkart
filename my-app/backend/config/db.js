const mongoose = require('mongoose');
const dns = require('dns');

const connectWithRetry = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    if (!/querySrv|ETIMEOUT|ENOTFOUND/.test(error.message)) {
      throw error;
    }

    const dnsServers = (process.env.MONGODB_DNS_SERVERS || '')
      .split(',')
      .map((server) => server.trim())
      .filter(Boolean);

    if (dnsServers.length === 0) {
      throw error;
    }

    console.warn('MongoDB SRV lookup failed. Retrying with configured DNS servers.');
    dns.setServers(dnsServers);
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
  }
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error('MONGO_URI is not defined in environment variables.');
    process.exit(1);
  }

  try {
    await connectWithRetry(mongoUri);
    console.log('MongoDB connected.');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
