import mongoose from 'mongoose'

// The frontend converts IDs with Number(), so students and subjects use numeric IDs
const counterSchema = new mongoose.Schema({ _id: String, seq: { type: Number, default: 0 } })
const Counter = mongoose.model('Counter', counterSchema)

export function autoIncrement(schema, name) {
  schema.pre('save', async function () {
    if (this.id != null) return
    const counter = await Counter.findByIdAndUpdate(name, { $inc: { seq: 1 } }, { returnDocument: 'after', upsert: true })
    this.set('id', counter.seq)
  })
}

export default Counter
