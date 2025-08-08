import prisma from '../prisma/client.js'
import bcrypt from 'bcryptjs'
import { generateToken } from '../utils/generateToken.js'

// Helper function to generate a referral code
function generateReferralCode() {
    return 'REF' + Math.random().toString(36).slice(2, 12).toUpperCase()
}

// POST /register
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body
  
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields required' })
    }
  
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return res.status(409).json({ message: 'User already exists' })
    }
  
    const hashed = await bcrypt.hash(password, 10)
    const referralCode = generateReferralCode()
  
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        referralCode,
        isBot: true,
      }
    })
  
    const token = generateToken(user.id)
    res.status(201).json({
      user: { id: user.id, name: user.name, email: user.email, referralCode: user.referralCode },
      token
    })
  }

// POST /login
export const loginUser = async (req, res) => {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ message: 'Invalid credentials' })

  const token = generateToken(user.id)
  res.json({ user: { id: user.id, name: user.name, email: user.email }, token })
}

// GET /me
export const getMe = async (req, res) => {
  const { id, name, email } = req.user
  res.json({ id, name, email })
}