import prisma from '../prisma/client.js'

const botNames = [
  'Alex', 'Jamie', 'Taylor', 'Jordan', 'Morgan', 'Riley', 'Drew', 'Casey',
  'Charlie', 'Avery', 'Skyler', 'Cameron', 'Reese', 'Logan', 'Peyton'
]

function getRandomBotName() {
  const index = Math.floor(Math.random() * botNames.length)
  return botNames[index] + ' Bot'
}

function generateUniqueEmail() {
  const random = Math.random().toString(36).substring(2, 10)
  return `bot_${random}@quizbot.com`
}

function generateReferralCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return 'REF' + Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export const joinMatch = async (req, res) => {
    try {
      const { userId, category, entryFee } = req.body;
  
      if (!userId || !category || !entryFee) {
        return res.status(400).json({ message: 'userId, category, and entryFee are required' });
      }
  
      // Check user & balance
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user || user.balance < entryFee) {
        return res.status(400).json({ message: 'Insufficient balance to join quiz' });
      }
  
      // Try to join an existing match
      const existingMatch = await prisma.match.findFirst({
        where: {
          category,
          status: 'waiting',
          NOT: { player1Id: userId }
        }
      });
  
      if (existingMatch) {
        await prisma.$transaction(async (tx) => {
          // Deduct from both players
          await tx.user.update({
            where: { id: existingMatch.player1Id },
            data: { balance: { decrement: entryFee } }
          });
  
          await tx.user.update({
            where: { id: userId },
            data: { balance: { decrement: entryFee } }
          });
  
          // Update match to ready
          await tx.match.update({
            where: { id: existingMatch.id },
            data: {
              player2Id: userId,
              status: 'ready',
              entryFee,
              totalPot: entryFee * 2
            }
          });
        });
  
        return res.json({ matchId: existingMatch.id });
      }
  
      // Otherwise create new match
      const newMatch = await prisma.match.create({
        data: {
          player1Id: userId,
          category,
          status: 'waiting',
          entryFee
        }
      });
  
      // Deduct from Player 1 immediately
      await prisma.user.update({
        where: { id: userId },
        data: { balance: { decrement: entryFee } }
      });
  
      // Bot fallback after 10s
      setTimeout(async () => {
        const match = await prisma.match.findUnique({
          where: { id: newMatch.id }
        });
  
        if (!match || match.player2Id) return; // opponent already joined
  
        // Create bot user
        const botUser = await prisma.user.create({
          data: {
            name: getRandomBotName(),
            email: generateUniqueEmail(),
            password: 'bot',
            isBot: true,
            referralCode: generateReferralCode()
          }
        });
  
        // Deduct from bot as well
        await prisma.user.update({
          where: { id: botUser.id },
          data: { balance: { decrement: entryFee } }
        });
  
        // Update match with bot
        await prisma.match.update({
          where: { id: match.id },
          data: {
            player2Id: botUser.id,
            status: 'ready',
            entryFee,
            totalPot: entryFee * 2
          }
        });
  
        console.log(`🤖 Bot ${botUser.name} joined match ${match.id}`);
      }, 10000);
  
      return res.json({ matchId: newMatch.id });
  
    } catch (error) {
      console.error('Error joining match:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
};
  
export const getMatchStatus = async (req, res) => {
    const { id } = req.params
  
    const matchId = parseInt(id)
    if (isNaN(matchId)) {
      return res.status(400).json({ message: 'Invalid match ID' })
    }
  
    const match = await prisma.match.findUnique({
      where: { id: matchId },
      include: {
        player1: true,
        player2: true,
      },
    })
  
    if (!match) {
      return res.status(404).json({ message: 'Match not found' })
    }
  
    res.json({
      status: match.status,
      player1: match.player1,
      player2: match.player2,
    })
}

// GET 10 random questions for a match
export const getMatchQuestions = async (req, res) => {
    try {
      const { matchId } = req.params;
  
      const match = await prisma.match.findUnique({
        where: { id: parseInt(matchId) },
        include: {
          questions: { // <- This is the MatchQuestion relation
            include: { question: true } // <- This gets the Question details
          }
        }
      });
  
      if (!match) {
        return res.status(404).json({ message: 'Match not found' });
      }
  
      // If no questions yet → generate them
      if (!match.questions || match.questions.length === 0) {
        const availableQuestions = await prisma.question.findMany({
          where: { category: match.category }
        });
  
        if (availableQuestions.length < 10) {
          return res.status(400).json({ message: 'Not enough questions for category' });
        }
  
        // Shuffle and pick 10
        const shuffled = availableQuestions.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 10);
  
        await prisma.matchQuestion.createMany({
          data: selected.map(q => ({
            matchId: match.id,
            questionId: q.id,
            correctAnswer: q.correct
          }))
        });
  
        return res.json(selected.map(({ correct, ...rest }) => rest));
      }
  
      // Already has questions → return them without correct answer
      const questionData = match.questions.map(mq => {
        const { correctAnswer, ...qData } = mq.question;
        return qData;
      });
  
      res.json(questionData);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to get match questions' });
    }
};

export const submitAnswers = async (req, res) => {
    try {
      const matchId = parseInt(req.params.matchId, 10);
      const playerId = req.user?.id; // ✅ From JWT middleware
      const { answers } = req.body;
  
      if (!playerId) {
        return res.status(400).json({ message: "Player authentication failed" });
      }
      if (!matchId || isNaN(matchId)) {
        return res.status(400).json({ message: "Invalid matchId" });
      }
  
      // ✅ Get match with players, questions, and answers
      const match = await prisma.match.findUnique({
        where: { id: matchId },
        include: {
          player1: true,
          player2: true,
          questions: { include: { question: true } },
          answers: true
        }
      });
  
      if (!match) {
        return res.status(404).json({ message: "Match not found" });
      }
  
      // ✅ Prevent duplicate submissions
      const alreadySubmitted = match.answers.some(a => a.playerId === playerId);
      if (alreadySubmitted) {
        return res.status(400).json({ message: "You have already submitted answers" });
      }
  
      // ✅ Save answers & calculate score
      let playerScore = 0;
      const playerAnswersDebug = [];
  
      for (const ans of answers) {
        const matchQuestion = match.questions.find(q => q.questionId === ans.questionId);
  
        let correctAnswerText = null;
        let isCorrect = false;
  
        if (matchQuestion) {
          // The stored correctAnswer is a letter (A/B/C/D)
          const correctLetter = matchQuestion.correctAnswer;
          const qData = matchQuestion.question;
  
          // Map letter to the actual text answer
          const optionMap = {
            A: qData.optionA,
            B: qData.optionB,
            C: qData.optionC,
            D: qData.optionD
          };
          correctAnswerText = optionMap[correctLetter] ?? null;
  
          // Compare player's selected answer (text) to correct answer (text)
          if (ans.selectedAnswer === correctAnswerText) {
            isCorrect = true;
            playerScore++;
          }
        }
  
        playerAnswersDebug.push({
          questionId: ans.questionId,
          selectedAnswer: ans.selectedAnswer,
          correctAnswer: correctAnswerText,
          isCorrect
        });
  
        await prisma.answer.create({
          data: {
            matchId: match.id,
            playerId,
            questionId: ans.questionId,
            selectedAnswer: ans.selectedAnswer,
            correctAnswer: correctAnswerText
          }
        });
      }
  
    //   console.log("DEBUG PLAYER ANSWERS:", playerAnswersDebug);
  
      // ✅ Store player's result
      await prisma.matchResult.create({
        data: { matchId: match.id, playerId, score: playerScore }
      });
  
      // ✅ Check if both results exist
      const results = await prisma.matchResult.findMany({ where: { matchId: match.id } });
  
      if (results.length < 2 && match.player2Id) {
        return res.json({ message: "Answers submitted, waiting for opponent..." });
      }
  
      // ✅ Compare scores to find winner
      const p1Result = results.find(r => r.playerId === match.player1Id);
      const p2Result = results.find(r => r.playerId === match.player2Id);
  
    //   console.log("DEBUG SCORES:", {
    //     player1Id: match.player1Id, score1: p1Result?.score ?? 0,
    //     player2Id: match.player2Id, score2: p2Result?.score ?? 0
    //   });
  
      let winnerId = null;
      let status = "finished";
  
      if (p1Result && p2Result) {
        if (p1Result.score > p2Result.score) {
          winnerId = match.player1Id;
        } else if (p2Result.score > p1Result.score) {
          winnerId = match.player2Id;
        } else {
          winnerId = null; // Draw
        }
      }
  
      // ✅ Update match record
      await prisma.match.update({
        where: { id: match.id },
        data: {
          playerScore: p1Result?.score ?? 0,
          opponentScore: p2Result?.score ?? 0,
          winnerId,
          status
        }
      });
  
      res.json({
        message: "Match completed",
        player1Score: p1Result?.score ?? 0,
        player2Score: p2Result?.score ?? 0,
        winnerId
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error submitting answers", error: error.message });
    }
};
  
export const getMatchResults = async (req, res) => {
    try {
      const { matchId } = req.params;
      const match = await prisma.match.findUnique({
        where: { id: parseInt(matchId) },
        include: {
          player1: true,
          player2: true,
        }
      });
  
      if (!match) {
        return res.status(404).json({ message: 'Match not found' });
      }
  
      // Check perspective
      const isPlayer1 = req.user.id === match.player1Id;
      const playerName = isPlayer1 ? match.player1.name : match.player2?.name || 'Bot';
      const opponentName = isPlayer1 ? (match.player2?.name || match.botName || 'Bot') : match.player1.name;
  
      // Determine match status
      let status = "finished";
  
      if (match.player2Id === null) {
        // Bot match → always finished
        status = "finished";
      } else {
        const p1ScoreExists = match.playerScore !== null;
        const p2ScoreExists = match.opponentScore !== null;
  
        if (!(p1ScoreExists && p2ScoreExists)) {
          status = "waiting_for_opponent";
        }
      }
  
      res.json({
        status,
        playerId: req.user.id,
        playerName,
        opponentName,
        winnerId: match.winnerId,
        playerScore: isPlayer1 ? match.playerScore : match.opponentScore,
        opponentScore: isPlayer1 ? match.opponentScore : match.playerScore
      });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error fetching results' });
    }
};