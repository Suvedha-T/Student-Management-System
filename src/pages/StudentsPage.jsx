import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StudentList from '../components/StudentList'
import Modal from '../components/Modal'
import { useStudents } from '../context/StudentContext'

export default function StudentsPage() {
  const { students, deleteStudent } = useStudents()
  const navigate = useNavigate()
  const [viewing, setViewing] = useState(null)
  const [confirm, setConfirm] = useState(null)

  return (
    <>
      <StudentList students={students} onView={setViewing} onDelete={setConfirm}
        onEdit={(s) => navigate(`/students/${s.id}/edit`)} />

      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(null)}>
          <dl className="details">
            {[['Roll number', viewing.rollNo], ['Email', viewing.email], ['Phone', viewing.phone],
              ['Gender', viewing.gender], ['Date of birth', viewing.dob], ['Department', viewing.department],
              ['Year', viewing.year], ['CGPA', viewing.cgpa], ['Attendance', `${viewing.attendance}%`],
              ['Address', viewing.address || '—']]
              .map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="actions" style={{ marginTop: 16 }}>
            <Link className="btn" to={`/reports?student=${viewing.id}`}>View report card</Link>
          </div>
        </Modal>
      )}

      {confirm && (
        <Modal title="Delete student?" onClose={() => setConfirm(null)}>
          <p>{confirm.name} ({confirm.rollNo}) will be removed permanently.</p>
          <div className="actions">
            <button className="btn ghost" onClick={() => setConfirm(null)}>Keep</button>
            <button className="btn danger" onClick={() => { deleteStudent(confirm); setConfirm(null) }}>Delete</button>
          </div>
        </Modal>
      )}
    </>
  )
}
