import Student from '../models/Student.js'
import Subject from '../models/Subject.js'
import HttpError from './HttpError.js'

// Checks that the subject exists and every student ID in `entries` belongs to its class
export async function checkClass(subjectId, entries) {
  const subject = await Subject.findOne({ id: subjectId })
  if (!subject) throw new HttpError(400, 'Validation failed', { subjectId: 'No subject with this ID' })

  const students = await Student.find({ department: subject.department, year: subject.year }, 'id')
  const allowed = new Set(students.map((s) => String(s.id)))
  const unknown = [...entries.keys()].filter((id) => !allowed.has(id))
  if (unknown.length) {
    throw new HttpError(400, 'Validation failed', {
      students: `Not in ${subject.department} Year ${subject.year}: ${unknown.join(', ')}`
    })
  }
}
