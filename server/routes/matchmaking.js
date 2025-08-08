import express from 'express'
import { joinMatch, getMatchStatus } from '../controllers/matchmakingController.js'

const router = express.Router()

router.post('/join', joinMatch)
router.get('/status/:id', getMatchStatus)


export default router