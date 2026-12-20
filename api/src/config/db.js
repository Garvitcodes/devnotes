import mongoose from 'mongoose';

export async function connectDB(uri) {
  if (!uri) throw new Error('MONGODB_URI is missing. Did you create the .env file?');
  mongoose.set('sanitizeFilter', true);      // blocks NoSQL injection like { "$ne": null }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}
