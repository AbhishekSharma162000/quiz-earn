import express from 'express'
import { joinMatch, getMatchStatus,  getMatchQuestions, submitAnswers, getMatchResults } from '../controllers/matchmakingController.js'
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router()

router.post('/join', joinMatch)
router.get('/status/:id', getMatchStatus)
router.get('/:matchId/questions', getMatchQuestions)
// router.post('/:matchId/submit', submitAnswers)
router.post('/:matchId/submit', protect, submitAnswers)
router.get('/:matchId/results', protect, getMatchResults)

export default router