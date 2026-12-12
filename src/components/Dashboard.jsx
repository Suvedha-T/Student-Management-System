import { DEPARTMENTS } from '../data'

export default function Dashboard({ students }) {
  const total = students.length
  const avg = (k) => total ? (students.reduce((s, x) => s + Number(x[k]), 0) / total).toFixed(1) : '0'
  const lowAttendance = students.filter((s) => Number(s.attendance) < 75)
  return (
    <section>
      <h1 className="page-title">Overview</h1>
      <div className="stats">
        <div className="stat"><strong>{total}</strong><span>Students enrolled</span></div>
        <div className="stat"><strong>{avg('cgpa')}</strong><span>Average CGPA</span></div>
        <div className="stat"><strong>{avg('attendance')}%</strong><span>Average attendance</span></div>
        <div className="stat warn"><strong>{lowAttendance.length}</strong><span>Below 75% attendance</span></div>
      </div>
      <div className="panel">
        <h2>Students by department</h2>
        {DEPARTMENTS.map((d) => {
          const n = students.filter((s) => s.department === d).length
          return (
            <div className="bar-row" key={d}>
              <span>{d}</span>
              <div className="bar"><div style={{ width: total ? `${(n / total) * 100}%` : 0 }} /></div>
              <b>{n}</b>
            </div>
          )
        })}
      </div>
      {lowAttendance.length > 0 && (
        <div className="panel">
          <h2>Needs attendance follow-up</h2>
          <ul className="plain">
            {lowAttendance.map((s) => <li key={s.id}>{s.name} ({s.rollNo}) — {s.attendance}%</li>)}
          </ul>
        </div>
      )}
    </section>
  )
}
