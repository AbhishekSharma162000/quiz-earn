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
  const { userId, category } = req.body
  const entryFee = 100

  if (!userId || !category) {
    return res.status(400).json({ message: 'userId and category are required' })
  }

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user || user.balance < entryFee) {
    return res.status(400).json({ message: 'Insufficient balance to join quiz' })
  }

  // Try to join an existing match
  const existingMatch = await prisma.match.findFirst({
    where: {
      category,
      status: 'waiting',
      NOT: { player1Id: userId }
    }
  })

  if (existingMatch) {
    const updatedMatch = await prisma.match.update({
      where: { id: existingMatch.id },
      data: {
        player2Id: userId,
        status: 'ready'
      }
    })

    // Deduct ₹100 from both users
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: existingMatch.player1Id },
        data: { balance: { decrement: entryFee } }
      })

      await tx.user.update({
        where: { id: userId },
        data: { balance: { decrement: entryFee } }
      })

      await tx.match.update({
        where: { id: existingMatch.id },
        data: {
          entryFee,
          totalPot: entryFee * 2
        }
      })
    })

    return res.json({ matchId: updatedMatch.id })
  }

  // Create new match and wait for bot fallback
  const newMatch = await prisma.match.create({
    data: {
      player1Id: userId,
      category,
      status: 'waiting'
    }
  })

  // ✅ Deduct balance from real user immediately
  await prisma.user.update({
    where: { id: userId },
    data: { balance: { decrement: entryFee } }
  })

  setTimeout(async () => {
    const match = await prisma.match.findUnique({
      where: { id: newMatch.id },
      include: { player2: true, player1: true }
    })

    if (!match || match.player2) return

    // Create bot user
    const botUser = await prisma.user.create({
      data: {
        name: getRandomBotName(),
        email: generateUniqueEmail(),
        password: 'bot',
        isBot: true,
        referralCode: generateReferralCode()
      }
    })

    // Update match with bot
    await prisma.match.update({
        where: { id: match.id },
        data: {
          player2Id: botUser.id, // ✅ use this since you have an explicit player2Id field
          status: 'ready',
          entryFee,
          totalPot: entryFee * 2
        }
    })

    // Deduct from only player1 (real user)
    // await prisma.user.update({
    //   where: { id: match.player1Id },
    //   data: { balance: { decrement: entryFee } }
    // })

    console.log(`🤖 Bot ${botUser.name} joined match ${match.id}`)
  }, 10000)

  return res.json({ matchId: newMatch.id })
}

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
  