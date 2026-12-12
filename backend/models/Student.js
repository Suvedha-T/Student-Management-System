import mongoose from 'mongoose'
import options from './schemaOptions.js'
import { autoIncrement } from './Counter.js'
import { DEPARTMENTS, YEARS, GENDERS, isValidDate } from '../utils/constants.js'

const studentSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  rollNo: { type: String, required: [true, 'Enter a roll number'], unique: true, trim: true, uppercase: true },
  name: { type: String, required: [true, 'Enter a name'], trim: true, minlength: [3, 'Name must be at least 3 characters'] },
  email: { type: String, required: [true, 'Enter an email address'], trim: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email address'] },
  phone: { type: String, required: [true, 'Enter a phone number'], match: [/^\d{10}$/, 'Phone must be 10 digits'] },
  gender: { type: String, enum: GENDERS, default: 'Male' },
  dob: { type: String, required: [true, 'Choose a date of birth'], validate: [isValidDate, 'Date of birth must be a valid YYYY-MM-DD date'] },
  department: { type: String, required: true, enum: DEPARTMENTS },
  year: { type: Number, required: true, enum: YEARS },
  cgpa: { type: Number, required: [true, 'Enter a CGPA'], min: [0, 'CGPA must be between 0 and 10'], max: [10, 'CGPA must be between 0 and 10'] },
  attendance: { type: Number, required: [true, 'Enter attendance'], min: [0, 'Attendance must be 0-100'], max: [100, 'Attendance must be 0-100'] },
  address: { type: String, default: '', trim: true }
}, options)

autoIncrement(studentSchema, 'student')

export default mongoose.model('Student', studentSchema)
