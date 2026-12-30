import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { SECRET } from '../config/jwt.js'

const session = user => ({ token: jwt.sign({ id: user.id }, SECRET, { expiresIn: '7d' }), user: { name: user.name, email: user.email } })
const strong = password => { if (!password || password.length < 6) throw Error('Password needs 6+ characters') }

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body
  strong(password)
  res.json(session(await User.create({ name, email: String(email).toLowerCase(), password: await bcrypt.hash(password, 10) })))
})

export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email).toLowerCase() })
  if (!user || !await bcrypt.compare(String(req.body.password), user.password)) throw Error('Wrong email or password')
  res.json(session(user))
})

export const changePassword = asyncHandler(async (req, res) => {
  strong(req.body.password)
  const user = await User.findById(req.uid)
  if (!await bcrypt.compare(String(req.body.old), user.password)) throw Error('Old password is wrong')
  user.password = await bcrypt.hash(req.body.password, 10)
  await user.save()
  res.json({ ok: true })
})
