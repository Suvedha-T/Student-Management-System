import { useEffect, useState } from 'react'
import ClassPicker, { useClassPicker } from '../components/ClassPicker'
import ClassEmpty from '../components/ClassEmpty'
import { useStudents, subjectAttendance } from '../context/StudentContext'

const today = () => new Date().toISOString().slice(0, 10)

export default function AttendancePage() {
  const { records, saveAttendance } = useStudents()
  const p = useClassPicker()
  const [date, setDate] = useState(today)
  const [statuses, setStatuses] = useState({})

  const recordId = `${date}_${p.subjectId}`
  const existing = records.find((r) => r.id === recordId)

  useEffect(() => {
    const init = {}
    p.classStudents.forEach((s) => { init[s.id] = existing?.statuses[s.id] || 'P' })
    setStatuses(init)
  }, [recordId, p.dept, p.year, p.classStudents.length, existing])

  const toggle = (id) => setStatuses({ ...statuses, [id]: statuses[id] === 'P' ? 'A' : 'P' })
  const markAll = (v) => setStatuses(Object.fromEntries(p.classStudents.map((s) => [s.id, v])))
  const presentCount = p.classStudents.filter((s) => statuses[s.id] === 'P').length

  return (
    <section>
      <h1 className="page-title">Attendance</h1>
      <ClassPicker p={p}>
        <input type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} className="auto" />
      </ClassPicker>

      <ClassEmpty p={p} />
      {p.classSubjects.length > 0 && p.classStudents.length > 0 && (
        <>
          <div className="list-head">
            <p className="count-line">
              {presentCount} of {p.classStudents.length} present
              {existing && <span className="saved-tag">Already saved for this date. Changes will update it.</span>}
            </p>
            <div className="actions">
              <button className="btn small ghost" onClick={() => markAll('P')}>Mark all present</button>
              <button className="btn small ghost" onClick={() => markAll('A')}>Mark all absent</button>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Roll no</th><th>Name</th><th>Status</th><th>Subject attendance</th></tr></thead>
              <tbody>
                {p.classStudents.map((s) => {
                  const pct = subjectAttendance(s.id, p.subjectId, records)
                  const present = statuses[s.id] === 'P'
                  return (
                    <tr key={s.id}>
                      <td className="mono">{s.rollNo}</td>
                      <td>{s.name}</td>
                      <td><button className={`toggle ${present ? 'present' : 'absent'}`} onClick={() => toggle(s.id)}>{present ? 'Present' : 'Absent'}</button></td>
                      <td className={pct !== null && pct < 75 ? 'low' : ''}>{pct === null ? '—' : `${pct}%`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="actions page-actions">
            <button className="btn" onClick={() => saveAttendance({ id: recordId, date, subjectId: p.subjectId, statuses })}>
              {existing ? 'Update attendance' : 'Save attendance'}
            </button>
          </div>
        </>
      )}
    </section>
  )
}
