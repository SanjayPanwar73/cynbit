import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { Inquiry } from './model.js';

const port = Number(process.env.PORT || 4000);
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB connected')).catch((error) => console.error('MongoDB connection failed:', error.message));
} else console.warn('MONGODB_URI is not configured; inquiry persistence is unavailable.');
createApp({ Inquiry }).listen(port, () => console.log(`Cynbit API listening on ${port}`));
