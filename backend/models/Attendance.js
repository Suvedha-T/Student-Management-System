import mongoose from 'mongoose'
import options from './schemaOptions.js'
import { isValidDate } from '../utils/constants.js'

const attendanceSchema = new mongoose.Schema({
  id: { type: String, unique: true }, // "<date>_<subjectId>", same as the frontend
  date: { type: String, required: true, validate: [isValidDate, 'Date must be a valid YYYY-MM-DD date'] },
  subjectId: { type: Number, required: true },
  // { "<studentId>": "P" | "A" }
  statuses: { type: Map, of: { type: String, enum: ['P', 'A'] }, required: true }
}, options)

export default mongoose.model('Attendance', attendanceSchema)
