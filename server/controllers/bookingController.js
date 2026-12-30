import jwt from 'jsonwebtoken'
import { SECRET } from '../config/jwt.js'
import Booking from '../models/Booking.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { check, preBooked, isExpired } from '../../client/src/data.js'

export const getBooked = asyncHandler(async (req, res) => {
  const { no, date, coach } = req.query
  const saved = await Booking.find({ 'train.no': String(no), date: String(date), coach: String(coach), status: 'Confirmed' })
  res.json(preBooked(String(no), String(date), String(coach)).concat(saved.flatMap(booking => booking.berths)))
})

export const createBooking = asyncHandler(async (req, res) => {
  const { date, cls, coach, berths, passengers, method } = req.body
  const { train, fare } = check(req.body)
  res.json(await Booking.create({ user: req.uid, train, date, cls, coach, berths, passengers, method, fare, pnr: String(Math.floor(1e9 + Math.random() * 9e9)) }))
})

export const getMyBookings = asyncHandler(async (req, res) => res.json(await Booking.find({ user: req.uid }).sort({ _id: -1 })))

export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, user: req.uid })
  if (booking && isExpired(booking)) throw Error('This ticket has expired')
  res.json(await Booking.findOneAndUpdate({ _id: req.params.id, user: req.uid }, { status: 'Cancelled' }, { new: true }))
})

export const getPnr = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({ pnr: req.params.pnr })
  if (!booking) throw Error('PNR not found')
  let uid
  try {
    uid = jwt.verify(req.headers.authorization?.split(' ')[1], SECRET).id
  } catch {}
  const { pnr, status, train, date, cls, coach, berths, fare, method, passengers } = booking
  res.json({ pnr, status, train, date, cls, coach, berths, ...(uid === booking.user && { passengers, fare, method }) })
})