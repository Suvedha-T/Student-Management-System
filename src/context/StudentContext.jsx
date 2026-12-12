import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../api'

const StudentContext = createContext(null)
// Attendance % of one student in one subject (null = no classes recorded)
export function subjectAttendance(studentId, subjectId, records) {
  let held = 0, present = 0
  records.forEach((r) => {
    const st = r.subjectId === subjectId && r.statuses[studentId]
    if (st) { held++; if (st === 'P') present++ }
  })
  return held ? Math.round((present / held) * 100) : null
}

// Marks of one student in one subject: { 'Internal 1': 42, ... } and overall %
export function subjectResult(studentId, subjectId, marks) {
  const byExam = {}
  let got = 0, max = 0
  marks.forEach((m) => {
    const v = m.subjectId === subjectId ? m.marks[studentId] : undefined
    if (v !== undefined) { byExam[m.exam] = v; got += v; max += m.max }
  })
  return { byExam, pct: max ? Math.round((got / max) * 100) : null }
}

export function StudentProvider({ children }) {
  const [data, setData] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState('')

  // Read everything from MongoDB through the API
  const loadData = async () => {
    try {
      const [students, subjects, records, marks] = await Promise.all(
        ['/students', '/subjects', '/attendance', '/marks'].map((path) => api(path))
      )
      setData({ students, subjects, records, marks })
      setLoadError('')
      return true
    } catch (err) {
      setLoadError(err.message)
      return false
    }
  }

  useEffect(() => { loadData() }, [])

  const { students: rawStudents = [], subjects = [], records = [], marks = [] } = data || {}

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(t)
  }, [toast])

  // Overall attendance comes from records; the typed value is used until classes are recorded
  const students = useMemo(() => rawStudents.map((s) => {
    let held = 0, present = 0
    records.forEach((r) => {
      const st = r.statuses[s.id]
      if (st) { held++; if (st === 'P') present++ }
    })
    return held ? { ...s, attendance: Math.round((present / held) * 100) } : s
  }), [rawStudents, records])

  // Send a change to the server, then reload so the screen matches the database
  const change = async (path, method, body, message) => {
    try {
      await api(path, method, body)
      const reloaded = await loadData()
      setToast(reloaded ? message : `${message}, but the screen could not refresh`)
      return true
    } catch (err) {
      setToast(err.message)
      return false
    }
  }

  const addStudent = (s) => change('/students', 'POST', s, 'Student added')
  const updateStudent = (s) => change(`/students/${s.id}`, 'PUT', s, 'Changes saved')
  const deleteStudent = (s) => change(`/students/${s.id}`, 'DELETE', undefined, `${s.name} deleted`)

  const addSubject = (s) => change('/subjects', 'POST', s, 'Subject added')
  const updateSubject = (s) => change(`/subjects/${s.id}`, 'PUT', s, 'Changes saved')
  const deleteSubject = (s) => change(`/subjects/${s.id}`, 'DELETE', undefined, `${s.code} deleted`)

  // Update the record if it already exists, otherwise create it
  const save = (path, list, rec, message) =>
    list.some((x) => x.id === rec.id)
      ? change(`${path}/${encodeURIComponent(rec.id)}`, 'PUT', rec, message)
      : change(path, 'POST', rec, message)
  const saveAttendance = (rec) => save('/attendance', records, rec, 'Attendance saved')
  const saveMarks = (rec) => save('/marks', marks, rec, 'Marks saved')

  const refreshData = async () => {
    setToast((await loadData()) ? 'Data refreshed' : 'Could not reach the server')
  }

  // Wait for the first load, so pages never start with empty lists
  if (!data) {
    return (
      <p style={{ padding: 32 }}>
        {loadError || 'Loading…'}
        {loadError && <button onClick={loadData} style={{ marginLeft: 12 }}>Try again</button>}
      </p>
    )
  }

  return (
    <StudentContext.Provider value={{
      students, addStudent, updateStudent, deleteStudent,
      subjects, addSubject, updateSubject, deleteSubject,
      records, saveAttendance, marks, saveMarks, refreshData, toast
    }}>
      {children}
    </StudentContext.Provider>
  )
}

export const useStudents = () => useContext(StudentContext)
