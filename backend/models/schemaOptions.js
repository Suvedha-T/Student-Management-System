// `id: false` turns off Mongoose's virtual `id` so we can store our own
export default {
  id: false,
  minimize: false,
  timestamps: true,
  versionKey: false,
  toJSON: {
    flattenMaps: true,
    transform: (doc, ret) => {
      delete ret._id
      return ret
    }
  }
}
