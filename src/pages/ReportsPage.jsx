import { useSearchParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts'
import { DEPARTMENTS, EXAMS, grade } from '../data'
import { useStudents, subjectAttendance, subjectResult } from '../context/StudentContext'

const GREEN = '#2f6b5e', GOLD = '#e0a526', RED = '#b93a33'
const GRADE_COLORS = { O: '#1f5a4e', 'A+': '#2f6b5e', A: '#5a9384', 'B+': '#e0a526', B: '#c98a1a', U: RED }

function ChartCard({ title, children }) {
  return (
    <div className="panel chart-card">
      <h2>{title}</h2>
      <ResponsiveContainer width="100%" height={240}>{children}</ResponsiveContainer>
    </div>
  )
}

export default function ReportsPage() {
  const { students, subjects, records, marks } = useStudents()
  const [params, setParams] = useSearchParams()
  const studentId = Number(params.get('student')) || ''

  // Chart data
  const byDept = DEPARTMENTS.map((d) => {
    const list = students.filter((s) => s.department === d)
    return { dept: d, cgpa: list.length ? +(list.reduce((a, s) => a + Number(s.cgpa), 0) / list.length).toFixed(2) : 0 }
  }).filter((d) => d.cgpa > 0)

  const bands = [['Below 65%', 0, 65], ['65–74%', 65, 75], ['75–84%', 75, 85], ['85% and above', 85, 101]]
    .map(([label, lo, hi]) => ({ label, count: students.filter((s) => s.attendance >= lo && s.attendance < hi).length, low: hi <= 75 }))

  const subjectAvg = subjects.map((sub) => {
    const cls = students.filter((s) => s.department === sub.department && s.year === sub.year)
    const pcts = cls.map((s) => subjectResult(s.id, sub.id, marks).pct).filter((v) => v !== null)
    return { code: sub.code, avg: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0 }
  }).filter((s) => s.avg > 0)

  const gradeCount = {}
  subjects.forEach((sub) => students
    .filter((s) => s.department === sub.department && s.year === sub.year)
    .forEach((s) => {
      const pct = subjectResult(s.id, sub.id, marks).pct
      if (pct !== null) gradeCount[grade(pct)] = (gradeCount[grade(pct)] || 0) + 1
    }))
  const grades = Object.keys(GRADE_COLORS).filter((g) => gradeCount[g]).map((g) => ({ name: g, value: gradeCount[g] }))

  // Report card
  const student = students.find((s) => s.id === studentId)
  const mySubjects = student ? subjects.filter((s) => s.department === student.department && s.year === student.year) : []

  return (
    <section>
      <h1 className="page-title">Reports</h1>

      <div className="charts no-print">
        <ChartCard title="Average CGPA by department">
          <BarChart data={byDept}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="dept" /><YAxis domain={[0, 10]} /><Tooltip />
            <Bar dataKey="cgpa" name="Average CGPA" fill={GREEN} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Students by attendance">
          <BarChart data={bands}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" /><YAxis allowDecimals={false} /><Tooltip />
            <Bar dataKey="count" name="Students" radius={[4, 4, 0, 0]}>
              {bands.map((b) => <Cell key={b.label} fill={b.low ? RED : GREEN} />)}
            </Bar>
          </BarChart>
        </ChartCard>

        <ChartCard title="Average marks by subject (%)">
          <BarChart data={subjectAvg}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="code" /><YAxis domain={[0, 100]} /><Tooltip />
            <Bar dataKey="avg" name="Average %" fill={GOLD} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Grade distribution">
          <PieChart>
            <Pie data={grades} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} label>
              {grades.map((g) => <Cell key={g.name} fill={GRADE_COLORS[g.name]} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </ChartCard>
      </div>

      <div className="panel report-card">
        <div className="list-head no-print">
          <h2>Student report card</h2>
          <div className="actions">
            <select value={studentId} onChange={(e) => setParams(e.target.value ? { student: e.target.value } : {})} className="auto">
              <option value="">Choose a student</option>
              {[...students].sort((a, b) => a.rollNo.localeCompare(b.rollNo))
                .map((s) => <option key={s.id} value={s.id}>{s.rollNo} – {s.name}</option>)}
            </select>
            {student && <button className="btn ghost" onClick={() => window.print()}>Print</button>}
          </div>
        </div>

        {!student ? (
          <p className="muted">Choose a student to see their subject-wise attendance, marks and grades.</p>
        ) : (
          <>
            <div className="card-head">
              <div><h2>{student.name}</h2><p className="muted">{student.rollNo} · {student.department} · Year {student.year}</p></div>
              <div className="card-stats">
                <div><strong>{student.cgpa}</strong><span>CGPA</span></div>
                <div><strong className={student.attendance < 75 ? 'low' : ''}>{student.attendance}%</strong><span>Attendance</span></div>
              </div>
            </div>
            {mySubjects.length === 0 ? (
              <p className="muted">No subjects for {student.department} Year {student.year} yet.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Code</th><th>Subject</th><th>Attendance</th>
                      {EXAMS.map((e) => <th key={e.name}>{e.name} /{e.max}</th>)}<th>Overall</th><th>Grade</th></tr>
                  </thead>
                  <tbody>
                    {mySubjects.map((sub) => {
                      const att = subjectAttendance(student.id, sub.id, records)
                      const res = subjectResult(student.id, sub.id, marks)
                      return (
                        <tr key={sub.id}>
                          <td className="mono">{sub.code}</td>
                          <td>{sub.name}</td>
                          <td className={att !== null && att < 75 ? 'low' : ''}>{att === null ? '—' : `${att}%`}</td>
                          {EXAMS.map((e) => <td key={e.name}>{res.byExam[e.name] ?? '—'}</td>)}
                          <td>{res.pct === null ? '—' : `${res.pct}%`}</td>
                          <td className={res.pct !== null && res.pct < 50 ? 'low' : ''}><b>{res.pct === null ? '—' : grade(res.pct)}</b></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
