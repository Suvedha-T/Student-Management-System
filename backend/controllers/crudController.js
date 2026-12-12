import HttpError from '../utils/HttpError.js'

/**
 * Builds the five CRUD handlers for a model.
 *  fields       - body fields a client may set (anything else is ignored)
 *  parseId      - turns the URL parameter into the stored id
 *  beforeSave   - extra validation, runs after schema validation
 *  afterDelete  - cleanup of related data
 */
export default function crudController(Model, { label, fields, parseId = String, sort, beforeSave, afterDelete }) {
  const pick = (body) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new HttpError(400, 'Send a JSON object with Content-Type: application/json')
    }
    return Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]))
  }

  const findOr404 = async (param) => {
    const doc = await Model.findOne({ id: parseId(param) })
    if (!doc) throw new HttpError(404, `${label} not found`)
    return doc
  }

  const validateAndSave = async (doc) => {
    await doc.validate()
    if (beforeSave) await beforeSave(doc)
    await doc.save()
  }

  return {
    create: async (req, res, next) => {
      try {
        const doc = new Model(pick(req.body))
        await validateAndSave(doc)
        res.status(201).json(doc)
      } catch (err) {
        next(err)
      }
    },

    getAll: async (req, res, next) => {
      try {
        res.json(await Model.find().sort(sort))
      } catch (err) {
        next(err)
      }
    },

    getById: async (req, res, next) => {
      try {
        res.json(await findOr404(req.params.id))
      } catch (err) {
        next(err)
      }
    },

    update: async (req, res, next) => {
      try {
        const doc = await findOr404(req.params.id)
        doc.set(pick(req.body))
        await validateAndSave(doc)
        res.json(doc)
      } catch (err) {
        next(err)
      }
    },

    remove: async (req, res, next) => {
      try {
        const doc = await findOr404(req.params.id)
        // Clean up first, so a failure leaves the record in place to retry
        if (afterDelete) await afterDelete(doc)
        await doc.deleteOne()
        res.json({ message: `${label} deleted`, id: doc.id })
      } catch (err) {
        next(err)
      }
    }
  }
}

export const numericId = (value) => {
  if (!/^\d+$/.test(value)) throw new HttpError(400, 'ID must be a positive whole number')
  return Number(value)
}
