import { useMemo, useState } from 'react'
import { DEPARTMENTS, YEARS } from '../data'

const PER_PAGE = 8

export default function StudentList({ students, onEdit, onDelete, onView }) {
  const [q, setQ] = useState('')
  const [dept, setDept] = useState('')
  const [year, setYear] = useState('')
  const [sort, setSort] = useState({ key: 'rollNo', dir: 1 })
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const t = q.toLowerCase()
    return students
      .filter((s) => (!t || [s.name, s.rollNo, s.email].some((v) => v.toLowerCase().includes(t)))
        && (!dept || s.department === dept) && (!year || s.year === Number(year)))
      .sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * sort.dir)
  }, [students, q, dept, year, sort])

  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PER_PAGE, current * PER_PAGE)
  const sortBy = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }))
  const arrow = (key) => (sort.key === key ? (sort.dir > 0 ? ' ▲' : ' ▼') : '')

  const exportCsv = () => {
    const cols = ['rollNo', 'name', 'email', 'phone', 'department', 'year', 'cgpa', 'attendance']
    const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => `"${r[c]}"`).join(','))].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'students.csv'
    a.click()
  }

  return (
    <section>
      <div className="list-head">
        <h1 className="page-title">Students</h1>
        <button className="btn ghost" onClick={exportCsv} disabled={!rows.length}>Export CSV</button>
      </div>
      <div className="filters">
        <input placeholder="Search by name, roll number or email" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} />
        <select value={dept} onChange={(e) => { setDept(e.target.value); setPage(1) }}>
          <option value="">All departments</option>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select value={year} onChange={(e) => { setYear(e.target.value); setPage(1) }}>
          <option value="">All years</option>{YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}
        </select>
      </div>
      {rows.length === 0 ? (
        <p className="empty">No students match these filters. Clear the search or add a new student.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th onClick={() => sortBy('rollNo')}>Roll no{arrow('rollNo')}</th>
                <th onClick={() => sortBy('name')}>Name{arrow('name')}</th>
                <th>Dept</th>
                <th onClick={() => sortBy('year')}>Year{arrow('year')}</th>
                <th onClick={() => sortBy('cgpa')}>CGPA{arrow('cgpa')}</th>
                <th onClick={() => sortBy('attendance')}>Attendance{arrow('attendance')}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.id}>
                  <td className="mono">{s.rollNo}</td>
                  <td><button className="link" onClick={() => onView(s)}>{s.name}</button></td>
                  <td>{s.department}</td>
                  <td>{s.year}</td>
                  <td>{s.cgpa.toFixed(2)}</td>
                  <td className={s.attendance < 75 ? 'low' : ''}>{s.attendance}%</td>
                  <td className="row-actions">
                    <button className="btn small ghost" onClick={() => onEdit(s)}>Edit</button>
                    <button className="btn small danger" onClick={() => onDelete(s)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <div className="pager">
          <button className="btn small ghost" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          <span>Page {current} of {pages}</span>
          <button className="btn small ghost" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      )}
    </section>
  )
}
