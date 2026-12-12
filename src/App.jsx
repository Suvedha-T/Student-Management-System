import { Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import StudentsPage from './pages/StudentsPage'
import StudentFormPage from './pages/StudentFormPage'
import SubjectsPage from './pages/SubjectsPage'
import AttendancePage from './pages/AttendancePage'
import MarksPage from './pages/MarksPage'
import ReportsPage from './pages/ReportsPage'
import { useStudents } from './context/StudentContext'
import './App.css'

export default function App() {
  const { students, toast } = useStudents()
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard students={students} />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/new" element={<StudentFormPage />} />
          <Route path="/students/:id/edit" element={<StudentFormPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/marks" element={<MarksPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
