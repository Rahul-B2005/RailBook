import { Router } from 'express'
import auth from '../middleware/auth.js'
import { getBooked, createBooking, getMyBookings, cancelBooking, getPnr } from '../controllers/bookingController.js'

const router = Router()
router.get('/booked', getBooked)
router.post('/bookings', auth, createBooking)
router.get('/bookings', auth, getMyBookings)
router.patch('/bookings/:id/cancel', auth, cancelBooking)
router.get('/pnr/:pnr', getPnr)
export default router
