require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const { User } = require('../models/User');

const seedAdmin = async () => {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in Backend/.env before running seed:admin');
  }

  await connectDB();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    existing.name = 'Super Admin';
    existing.password = password;
    existing.role = 'super_admin';
    existing.isActive = true;
    existing.failedLoginAttempts = 0;
    existing.lockUntil = null;
    await existing.save();
    console.log(`Super Admin credentials updated: ${existing.email}`);
    return;
  }

  const admin = await User.create({
    name: 'Super Admin',
    email: email.toLowerCase(),
    password,
    role: 'super_admin',
    isActive: true,
  });
  console.log(`Super Admin seeded: ${admin.email}`);
};

seedAdmin()
  .catch((err) => {
    console.error('Admin seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
  });
