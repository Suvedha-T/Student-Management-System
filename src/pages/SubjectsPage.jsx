import { useState } from 'react'
import Modal from '../components/Modal'
import { DEPARTMENTS, YEARS, emptySubject } from '../data'
import { useStudents } from '../context/StudentContext'

export default function SubjectsPage() {
  const { subjects, students, records, addSubject, updateSubject, deleteSubject } = useStudents()
  const [dept, setDept] = useState('')
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [error, setError] = useState('')

  const list = subjects.filter((s) => !dept || s.department === dept).sort((a, b) => a.code.localeCompare(b.code))
  const studentCount = (s) => students.filter((x) => x.department === s.department && x.year === s.year).length
  const classesHeld = (s) => records.filter((r) => r.subjectId === s.id).length
  const open = (s) => { setError(''); setEditing(s ? { ...s } : { ...emptySubject }) }
  const set = (k) => (e) => setEditing({ ...editing, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    const code = editing.code.trim().toUpperCase()
    if (!code || editing.name.trim().length < 3) return setError('Enter a subject code and a name of at least 3 characters')
    if (subjects.some((s) => s.code === code && s.id !== editing.id)) return setError('This subject code already exists')
    const data = { ...editing, code, name: editing.name.trim(), year: Number(editing.year), credits: Number(editing.credits) }
    editing.id ? updateSubject(data) : addSubject(data)
    setEditing(null)
  }

  return (
    <section>
      <div className="list-head">
        <h1 className="page-title">Subjects</h1>
        <button className="btn" onClick={() => open(null)}>Add subject</button>
      </div>
      <div className="filters">
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="">All departments</option>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      {list.length === 0 ? (
        <p className="empty">No subjects yet. Add one to start taking attendance.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Subject</th><th>Dept</th><th>Year</th><th>Credits</th><th>Faculty</th><th>Students</th><th>Classes held</th><th></th></tr></thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.id}>
                  <td className="mono">{s.code}</td><td>{s.name}</td><td>{s.department}</td><td>{s.year}</td>
                  <td>{s.credits}</td><td>{s.faculty || '—'}</td><td>{studentCount(s)}</td><td>{classesHeld(s)}</td>
                  <td className="row-actions">
                    <button className="btn small ghost" onClick={() => open(s)}>Edit</button>
                    <button className="btn small danger" onClick={() => setConfirm(s)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <Modal title={editing.id ? `Edit ${editing.code}` : 'Add subject'} onClose={() => setEditing(null)}>
          <form className="form" onSubmit={save} noValidate>
            <label>Subject code<input value={editing.code} onChange={set('code')} /></label>
            <label>Credits<input type="number" min="1" max="6" value={editing.credits} onChange={set('credits')} /></label>
            <label className="wide">Subject name<input value={editing.name} onChange={set('name')} /></label>
            <label>Department
              <select value={editing.department} onChange={set('department')}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select>
            </label>
            <label>Year
              <select value={editing.year} onChange={set('year')}>{YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}</select>
            </label>
            <label className="wide">Faculty<input value={editing.faculty} onChange={set('faculty')} /></label>
            {error && <p className="form-error wide">{error}</p>}
            <div className="actions wide">
              <button type="button" className="btn ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="btn">{editing.id ? 'Save changes' : 'Add subject'}</button>
            </div>
          </form>
        </Modal>
      )}

      {confirm && (
        <Modal title="Delete subject?" onClose={() => setConfirm(null)}>
          <p>{confirm.code} – {confirm.name}, with its attendance and marks, will be removed permanently.</p>
          <div className="actions">
            <button className="btn ghost" onClick={() => setConfirm(null)}>Keep</button>
            <button className="btn danger" onClick={() => { deleteSubject(confirm); setConfirm(null) }}>Delete</button>
          </div>
        </Modal>
      )}
    </section>
  )
}
