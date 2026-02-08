import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import 'dotenv/config';
import User from './server/models/User.js'; // adjust path if needed

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI not defined in .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    const existingAdmin = await User.findOne({ email: 'admin@rentease.com' });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      process.exit(0);
    }

    const adminUser = new User({
      name: 'Admin',
      email: 'admin@rentease.com',
      password: 'admin123',
      phone: '9999999999',
      address: {
        street: 'Admin Street',
        city: 'City',
        state: 'State',
        zipCode: '000000',
        country: 'India'
      },
      idProof: 'admin-id.pdf',
      role: 'admin',
      isVerified: true
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
