const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://localhost:27017/growup_digital';
let listenersBound = false;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (globalThis.__growupMongoPromise) {
    return globalThis.__growupMongoPromise;
  }

  const mongoUri = process.env.MONGODB_URI || (!process.env.VERCEL ? DEFAULT_URI : '');
  if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is not set.');
  }

  mongoose.set('strictQuery', true);

  if (!listenersBound) {
    listenersBound = true;
    mongoose.connection.on('error', (err) => {
      console.error(`MongoDB connection error: ${err.message}`);
    });
    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
      globalThis.__growupMongoPromise = null;
    });
  }

  globalThis.__growupMongoPromise = mongoose
    .connect(mongoUri, {
      serverSelectionTimeoutMS: 8000,
    })
    .then((conn) => {
      console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
      return conn;
    })
    .catch((err) => {
      globalThis.__growupMongoPromise = null;
      throw err;
    });

  return globalThis.__growupMongoPromise;
};

const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
};

module.exports = { connectDB, disconnectDB };
