const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function api(path, method = 'GET', body) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const details = Object.values(data.errors || {}).join(', ')
    throw new Error(details || data.message || `Request failed (${res.status})`)
  }
  return data
}
