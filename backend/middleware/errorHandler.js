export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(err.errors).map(([k, e]) =>
      [k, e.name === 'CastError' ? `Invalid value for ${k}` : e.message]))
    return res.status(400).json({ message: 'Validation failed', errors })
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0]
    const message = field === 'id' ? 'This record already exists' : `This ${field} already exists`
    return res.status(409).json({ message })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' })
  }

  const status = err.status || 500
  if (status === 500) console.error(err)
  res.status(status).json({ message: status === 500 ? 'Something went wrong on the server' : err.message, errors: err.errors })
}
