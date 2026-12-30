import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema({
  user: String,
  train: Object,
  date: String,
  cls: String,
  coach: String,
  berths: [String],
  passengers: [{ name: String, age: Number, gender: String }],
  fare: Number,
  method: String,
  pnr: { type: String, unique: true },
  status: { type: String, default: 'Confirmed' }
})

bookingSchema.index(
  { 'train.no': 1, date: 1, coach: 1, berths: 1 },
  { unique: true, partialFilterExpression: { status: 'Confirmed' } }
)

export default mongoose.models.Ticket || mongoose.model('Ticket', bookingSchema)
