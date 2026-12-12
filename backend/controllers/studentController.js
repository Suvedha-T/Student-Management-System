import Student from '../models/Student.js'
import Attendance from '../models/Attendance.js'
import Mark from '../models/Mark.js'
import crudController, { numericId } from './crudController.js'

export default crudController(Student, {
  label: 'Student',
  fields: ['rollNo', 'name', 'email', 'phone', 'gender', 'dob', 'department', 'year', 'cgpa', 'attendance', 'address'],
  parseId: numericId,
  sort: { rollNo: 1 },
  afterDelete: async ({ id }) => {
    await Attendance.updateMany({}, { $unset: { [`statuses.${id}`]: '' } })
    await Mark.updateMany({}, { $unset: { [`marks.${id}`]: '' } })
  }
})
