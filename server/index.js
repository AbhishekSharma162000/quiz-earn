import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import cors from 'cors'
import matchmakingRoutes from './routes/matchmaking.js'
import userRoutes from './routes/user.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173', // ← your Vite frontend origin
  credentials: true,
}))

// Use versioned API base path
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/matchmaking', matchmakingRoutes);
app.use(userRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))