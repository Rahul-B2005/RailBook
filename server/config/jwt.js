import { randomBytes } from 'crypto'

export const SECRET = process.env.JWT_SECRET || randomBytes(32).toString('hex')
