const mongoose = require('mongoose');

const env = process.env.NODE_ENV || 'development';

const configs = {
  development: {
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    PORT: process.env.PORT || 5000
  },
  production: {
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    PORT: process.env.PORT || 5000
  }
};

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(configs[env].MONGODB_URI);
    console.log(`MongoDB connected successfully in ${env} mode: ${conn.connection.host}`);
    console.log(`Mongoose readyState: ${mongoose.connection.readyState}`);
  } catch (error) {
    console.error('DB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { connectDB, configs };