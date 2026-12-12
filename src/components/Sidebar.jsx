import { NavLink } from 'react-router-dom'
import { useStudents } from '../context/StudentContext'

const LINKS = [
  ['/', 'Overview'], ['/students', 'Students'], ['/students/new', 'Add student'],
  ['/subjects', 'Subjects'], ['/attendance', 'Attendance'], ['/marks', 'Marks'], ['/reports', 'Reports']
]

export default function Sidebar() {
  const { refreshData } = useStudents()
  return (
    <aside className="sidebar">
      <div className="brand">Student Register</div>
      <nav>
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
        ))}
      </nav>
      <button className="reset" onClick={refreshData}>Refresh data</button>
    </aside>
  )
}
