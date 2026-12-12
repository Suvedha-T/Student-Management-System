import Mark from '../models/Mark.js'
import crudController from './crudController.js'
import { checkClass } from '../utils/classCheck.js'
import { EXAMS } from '../utils/constants.js'
import HttpError from '../utils/HttpError.js'

export default crudController(Mark, {
  label: 'Marks record',
  fields: ['exam', 'subjectId', 'marks'],
  sort: { subjectId: 1, exam: 1 },
  beforeSave: async (doc) => {
    const id = `${doc.exam}_${doc.subjectId}`
    if (!doc.isNew && doc.id !== id) throw new HttpError(400, 'Exam and subject of a saved record cannot be changed')
    if ([...doc.marks.values()].some((v) => v > doc.max)) {
      throw new HttpError(400, 'Validation failed', { marks: `Marks must be between 0 and ${doc.max}` })
    }
    await checkClass(doc.subjectId, doc.marks)
    doc.set('id', id)
  }
})
