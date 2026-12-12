import { Link, useNavigate, useParams } from 'react-router-dom'
import StudentForm from '../components/StudentForm'
import { useStudents } from '../context/StudentContext'

export default function StudentFormPage() {
  const { id } = useParams()
  const { students, addStudent, updateStudent } = useStudents()
  const navigate = useNavigate()
  const editing = id ? students.find((s) => String(s.id) === id) : null

  if (id && !editing) {
    return <p className="empty">No student found with this ID. <Link to="/students">Back to students</Link></p>
  }
  // Stay on the form if the server rejects the data, so nothing typed is lost
  const save = async (s) => {
    const ok = await (s.id ? updateStudent(s) : addStudent(s))
    if (ok) navigate('/students')
  }

  return <StudentForm key={id || 'new'} initial={editing} students={students}
    onSave={save} onCancel={() => navigate('/students')} />
}
