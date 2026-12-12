// Deletes all data and loads the frontend's sample data
import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import Student from '../models/Student.js'
import Subject from '../models/Subject.js'
import Attendance from '../models/Attendance.js'
import Mark from '../models/Mark.js'
import Counter from '../models/Counter.js'
import { seed, seedSubjects, seedRecords, seedMarks } from './sampleData.js'

try {
  await connectDB()
  for (const Model of [Student, Subject, Attendance, Mark, Counter]) await Model.deleteMany({})
  await Student.insertMany(seed)
  await Subject.insertMany(seedSubjects)
  await Attendance.insertMany(seedRecords)
  await Mark.insertMany(seedMarks)
  await Counter.insertMany([
    { _id: 'student', seq: Math.max(...seed.map((s) => s.id)) },
    { _id: 'subject', seq: Math.max(...seedSubjects.map((s) => s.id)) }
  ])
  console.log(`Seeded ${seed.length} students, ${seedSubjects.length} subjects, ${seedRecords.length} attendance records, ${seedMarks.length} mark records`)
} catch (err) {
  console.error('Seeding failed:', err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
