import { Router } from 'express'
import auth from '../middleware/auth.js'
import { register, login, changePassword } from '../controllers/authController.js'

const router = Router()
router.post('/register', register)
router.post('/login', login)
router.put('/password', auth, changePassword)
export default router
