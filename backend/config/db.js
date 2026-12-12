import mongoose from 'mongoose'

export default async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI is missing. Copy .env.example to .env')
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
  // Make sure unique indexes exist before the first request
  await Promise.all(Object.values(mongoose.models).map((m) => m.init()))
  console.log('MongoDB connected')
}
