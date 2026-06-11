import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/database.ts'
import usersRouter from './routes/users.ts'
import teamsRouter from './routes/teams.ts'
import activitiesRouter from './routes/activities.ts'
import leaderboardRouter from './routes/leaderboard.ts'
import workoutsRouter from './routes/workouts.ts'

dotenv.config()

const app = express()
const PORT = parseInt(process.env.PORT || '8000', 10)

// Middleware
app.use(cors())
app.use(express.json())

// Connect to MongoDB
connectDB()

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'OctoFit Tracker API is running' })
})

// API Routes
app.use('/api/users', usersRouter)
app.use('/api/teams', teamsRouter)
app.use('/api/activities', activitiesRouter)
app.use('/api/leaderboard', leaderboardRouter)
app.use('/api/workouts', workoutsRouter)

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ OctoFit Tracker API running on http://localhost:${PORT}`)
})

export default app
