import Attendance from '../models/Attendance.js'
import crudController from './crudController.js'
import { checkClass } from '../utils/classCheck.js'
import HttpError from '../utils/HttpError.js'

export default crudController(Attendance, {
  label: 'Attendance record',
  fields: ['date', 'subjectId', 'statuses'],
  sort: { date: 1, subjectId: 1 },
  beforeSave: async (doc) => {
    const id = `${doc.date}_${doc.subjectId}`
    if (!doc.isNew && doc.id !== id) throw new HttpError(400, 'Date and subject of a saved record cannot be changed')
    // UTC+14 is the furthest-ahead time zone, so this never rejects a user's "today"
    const latest = new Date(Date.now() + 14 * 3600 * 1000).toISOString().slice(0, 10)
    if (doc.date > latest) throw new HttpError(400, 'Validation failed', { date: 'Date cannot be in the future' })
    if (!doc.statuses.size) throw new HttpError(400, 'Validation failed', { statuses: 'Mark at least one student' })
    await checkClass(doc.subjectId, doc.statuses)
    doc.set('id', id)
  }
})
