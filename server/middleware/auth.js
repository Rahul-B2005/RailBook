import jwt from 'jsonwebtoken'
import { SECRET } from '../config/jwt.js'

export default function auth(req, res, next) {
  try {
    req.uid = jwt.verify(req.headers.authorization?.split(' ')[1], SECRET).id
    next()
  } catch {
    res.status(401).json({ error: 'Please log in' })
  }
}
