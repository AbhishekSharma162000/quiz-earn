import express from 'express'
import { getUserById } from '../controllers/userController.js'

const router = express.Router()

router.get('/api/v1/users/:id', getUserById)

export default router