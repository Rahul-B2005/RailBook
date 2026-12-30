import mongoose from 'mongoose'

export default async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI || '', { serverSelectionTimeoutMS: 5000 })
  } catch (error) {
    console.error('Could not connect to MongoDB. Start MongoDB or set MONGO_URI.\n' + error.message)
    process.exit(1)
  }
}
