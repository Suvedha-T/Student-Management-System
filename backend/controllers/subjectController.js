import Subject from '../models/Subject.js'
import Attendance from '../models/Attendance.js'
import Mark from '../models/Mark.js'
import crudController, { numericId } from './crudController.js'

export default crudController(Subject, {
  label: 'Subject',
  fields: ['code', 'name', 'department', 'year', 'credits', 'faculty'],
  parseId: numericId,
  sort: { code: 1 },
  // Same behaviour as the frontend: attendance and marks go with the subject
  afterDelete: async ({ id }) => {
    await Attendance.deleteMany({ subjectId: id })
    await Mark.deleteMany({ subjectId: id })
  }
})
