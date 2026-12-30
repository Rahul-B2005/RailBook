import 'dotenv/config'
import express from 'express'
import connectDB from './config/db.js'
import { fileURLToPath } from 'url'
import authRoutes from './routes/auth.js'
import trainRoutes from './routes/trains.js'
import bookingRoutes from './routes/bookings.js'
import Booking from './models/Booking.js'

const app = express()
app.use(express.json())
app.use('/api', authRoutes)
app.use('/api/trains', trainRoutes)
app.use('/api', bookingRoutes)

// Serve the built React application after running the client build.
app.use(express.static(fileURLToPath(new URL('../client/build', import.meta.url))))

await connectDB()
await Booking.init()
const port = process.env.PORT || 8014
app.listen(port, () => console.log('RailBook running on http://localhost:' + port))
