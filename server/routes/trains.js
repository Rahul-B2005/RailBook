import { Router } from 'express'
import { searchTrains } from '../controllers/trainController.js'

const router = Router()
router.get('/', searchTrains)
export default router
