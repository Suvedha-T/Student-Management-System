import mongoose from 'mongoose'
import options from './schemaOptions.js'
import { EXAMS } from '../utils/constants.js'

const markSchema = new mongoose.Schema({
  id: { type: String, unique: true }, // "<exam>_<subjectId>", same as the frontend
  exam: { type: String, required: true, enum: EXAMS.map((e) => e.name) },
  subjectId: { type: Number, required: true },
  max: { type: Number },
  // { "<studentId>": score }
  marks: { type: Map, of: { type: Number, min: [0, 'Marks cannot be negative'] }, required: true }
}, options)

// The server sets `max` from the exam, so a client cannot change it
markSchema.pre('validate', function () {
  const exam = EXAMS.find((e) => e.name === this.exam)
  if (exam) this.max = exam.max
})

export default mongoose.model('Mark', markSchema)
