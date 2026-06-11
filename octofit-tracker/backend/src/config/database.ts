import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✓ MongoDB connected to octofit_db');
  } catch (error) {
    console.error('✗ MongoDB connection error - will retry in background');
    console.error('  Make sure MongoDB is running: mongod');
  }
};

export default mongoose;
