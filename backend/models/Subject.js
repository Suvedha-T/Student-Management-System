import mongoose from 'mongoose'
import options from './schemaOptions.js'
import { autoIncrement } from './Counter.js'
import { DEPARTMENTS, YEARS } from '../utils/constants.js'

const subjectSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  code: { type: String, required: [true, 'Enter a subject code'], unique: true, trim: true, uppercase: true },
  name: { type: String, required: [true, 'Enter a subject name'], trim: true, minlength: [3, 'Name must be at least 3 characters'] },
  department: { type: String, required: true, enum: DEPARTMENTS },
  year: { type: Number, required: true, enum: YEARS },
  credits: {
    type: Number, required: true, min: 1, max: 6,
    validate: [Number.isInteger, 'Credits must be a whole number']
  },
  faculty: { type: String, default: '', trim: true }
}, options)

autoIncrement(subjectSchema, 'subject')

export default mongoose.model('Subject', subjectSchema)
