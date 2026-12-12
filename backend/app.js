import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import studentRoutes from './routes/studentRoutes.js'
import subjectRoutes from './routes/subjectRoutes.js'
import attendanceRoutes from './routes/attendanceRoutes.js'
import markRoutes from './routes/markRoutes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((o) => o.trim())

app.use(cors({ origin: origins }))
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1
  res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'database unavailable' })
})

app.use('/api/students', studentRoutes)
app.use('/api/subjects', subjectRoutes)
app.use('/api/attendance', attendanceRoutes)
app.use('/api/marks', markRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
