import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from '../config/env.js';

if (!DB_URI) {
  throw new Error('Please define the DB_URI environment variable inside .env<environment>.local');
}

const connectToDatabase = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(`Connected to database in ${NODE_ENV} mode`);
  } catch (error) {
    console.error('Error connecting to database:', error.message);
    process.exit(1); // Optional: kills app if DB fails
  }
};

export default connectToDatabase;