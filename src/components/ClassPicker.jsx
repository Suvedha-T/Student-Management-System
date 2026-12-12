import { useEffect, useState } from 'react'
import { DEPARTMENTS, YEARS } from '../data'
import { useStudents } from '../context/StudentContext'

// Shared department / year / subject selection for Attendance and Marks
export function useClassPicker() {
  const { students, subjects } = useStudents()
  const [dept, setDept] = useState(subjects[0]?.department || 'CSE')
  const [year, setYear] = useState(subjects[0]?.year || 1)
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '')

  const classSubjects = subjects.filter((s) => s.department === dept && s.year === year)
  const classStudents = students
    .filter((s) => s.department === dept && s.year === year)
    .sort((a, b) => a.rollNo.localeCompare(b.rollNo))

  useEffect(() => {
    if (!classSubjects.some((s) => s.id === subjectId)) setSubjectId(classSubjects[0]?.id || '')
  }, [dept, year, subjects])

  return { dept, setDept, year, setYear, subjectId, setSubjectId, classSubjects, classStudents }
}

export default function ClassPicker({ p, children }) {
  return (
    <div className="filters">
      {children}
      <select value={p.dept} onChange={(e) => p.setDept(e.target.value)}>
        {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select value={p.year} onChange={(e) => p.setYear(Number(e.target.value))}>
        {YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}
      </select>
      <select value={p.subjectId} onChange={(e) => p.setSubjectId(Number(e.target.value))} disabled={!p.classSubjects.length}>
        {p.classSubjects.map((s) => <option key={s.id} value={s.id}>{s.code} – {s.name}</option>)}
      </select>
    </div>
  )
}
