// Keep these in step with the frontend's src/data.js
export const DEPARTMENTS = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT']
export const YEARS = [1, 2, 3, 4]
export const GENDERS = ['Male', 'Female', 'Other']
export const EXAMS = [
  { name: 'Internal 1', max: 50 },
  { name: 'Internal 2', max: 50 },
  { name: 'Semester', max: 100 }
]

export const isValidDate = (v) =>
  /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v)
