import { Link } from 'react-router-dom'

export default function ClassEmpty({ p }) {
  if (!p.classSubjects.length)
    return <p className="empty">{p.dept} Year {p.year} has no subjects. <Link to="/subjects">Add a subject</Link> first.</p>
  if (!p.classStudents.length)
    return <p className="empty">No students in {p.dept} Year {p.year}. <Link to="/students/new">Add a student</Link> first.</p>
  return null
}
