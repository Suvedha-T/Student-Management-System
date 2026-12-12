import { useEffect, useState } from 'react'
import ClassPicker, { useClassPicker } from '../components/ClassPicker'
import ClassEmpty from '../components/ClassEmpty'
import { EXAMS, grade } from '../data'
import { useStudents, subjectResult } from '../context/StudentContext'

export default function MarksPage() {
  const { marks, saveMarks } = useStudents()
  const p = useClassPicker()
  const [exam, setExam] = useState(EXAMS[0].name)
  const [entries, setEntries] = useState({})

  const max = EXAMS.find((e) => e.name === exam).max
  const recordId = `${exam}_${p.subjectId}`
  const existing = marks.find((m) => m.id === recordId)

  useEffect(() => {
    const init = {}
    p.classStudents.forEach((s) => { init[s.id] = existing?.marks[s.id] ?? '' })
    setEntries(init)
  }, [recordId, p.dept, p.year, p.classStudents.length, existing])

  const invalid = (v) => v !== '' && (isNaN(v) || Number(v) < 0 || Number(v) > max)
  const hasError = Object.values(entries).some(invalid)

  const save = () => {
    const clean = {}
    Object.entries(entries).forEach(([id, v]) => { if (v !== '') clean[id] = Number(v) })
    saveMarks({ id: recordId, exam, subjectId: p.subjectId, max, marks: clean })
  }

  return (
    <section>
      <h1 className="page-title">Marks</h1>
      <ClassPicker p={p}>
        <select value={exam} onChange={(e) => setExam(e.target.value)}>
          {EXAMS.map((e) => <option key={e.name} value={e.name}>{e.name} (out of {e.max})</option>)}
        </select>
      </ClassPicker>

      <ClassEmpty p={p} />
      {p.classSubjects.length > 0 && p.classStudents.length > 0 && (
        <>
          <p className="count-line">
            Enter marks out of {max}. Leave blank if the student was absent.
            {existing && <span className="saved-tag">Already saved. Changes will update it.</span>}
          </p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Roll no</th><th>Name</th><th>Marks</th><th>%</th><th>Grade</th><th>Subject overall</th></tr></thead>
              <tbody>
                {p.classStudents.map((s) => {
                  const v = entries[s.id] ?? ''
                  const pct = v === '' || invalid(v) ? null : Math.round((Number(v) / max) * 100)
                  const overall = subjectResult(s.id, p.subjectId, marks).pct
                  return (
                    <tr key={s.id}>
                      <td className="mono">{s.rollNo}</td>
                      <td>{s.name}</td>
                      <td>
                        <input type="number" min="0" max={max} value={v} aria-label={`Marks for ${s.name}`}
                          className={`mark-input ${invalid(v) ? 'bad' : ''}`}
                          onChange={(e) => setEntries({ ...entries, [s.id]: e.target.value })} />
                      </td>
                      <td>{pct === null ? '—' : `${pct}%`}</td>
                      <td className={pct !== null && pct < 50 ? 'low' : ''}>{pct === null ? '—' : grade(pct)}</td>
                      <td>{overall === null ? '—' : `${overall}% (${grade(overall)})`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {hasError && <p className="form-error">Marks must be between 0 and {max}.</p>}
          <div className="actions page-actions">
            <button className="btn" onClick={save} disabled={hasError}>{existing ? 'Update marks' : 'Save marks'}</button>
          </div>
        </>
      )}
    </section>
  )
}
