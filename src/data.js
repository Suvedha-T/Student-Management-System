export const DEPARTMENTS = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT']
export const YEARS = [1, 2, 3, 4]
export const EXAMS = [
  { name: 'Internal 1', max: 50 },
  { name: 'Internal 2', max: 50 },
  { name: 'Semester', max: 100 }
]
export const grade = (pct) =>
  pct >= 90 ? 'O' : pct >= 80 ? 'A+' : pct >= 70 ? 'A' : pct >= 60 ? 'B+' : pct >= 50 ? 'B' : 'U'

export const emptyStudent = {
  rollNo: '', name: '', email: '', phone: '', gender: 'Male', dob: '',
  department: 'CSE', year: 1, cgpa: '', attendance: '', address: ''
}
export const emptySubject = { code: '', name: '', department: 'CSE', year: 1, credits: 3, faculty: '' }

export const seed = [
  { id: 1, rollNo: '22CS001', name: 'Arun Kumar', email: 'arun@college.edu', phone: '9876543210', gender: 'Male', dob: '2004-05-12', department: 'CSE', year: 3, cgpa: 8.7, attendance: 92, address: 'Madurai' },
  { id: 2, rollNo: '22EC014', name: 'Priya Raman', email: 'priya@college.edu', phone: '9123456780', gender: 'Female', dob: '2004-08-03', department: 'ECE', year: 3, cgpa: 9.1, attendance: 96, address: 'Chennai' },
  { id: 3, rollNo: '23ME022', name: 'Karthik S', email: 'karthik@college.edu', phone: '9988776655', gender: 'Male', dob: '2005-01-21', department: 'MECH', year: 2, cgpa: 7.4, attendance: 71, address: 'Coimbatore' },
  { id: 4, rollNo: '24IT005', name: 'Divya Lakshmi', email: 'divya@college.edu', phone: '9445566778', gender: 'Female', dob: '2006-03-30', department: 'IT', year: 1, cgpa: 8.2, attendance: 88, address: 'Trichy' },
  { id: 5, rollNo: '22CS019', name: 'Sneha M', email: 'sneha@college.edu', phone: '9001122334', gender: 'Female', dob: '2004-11-02', department: 'CSE', year: 3, cgpa: 9.3, attendance: 94, address: 'Salem' },
  { id: 6, rollNo: '22CS027', name: 'Vignesh R', email: 'vignesh@college.edu', phone: '9887766554', gender: 'Male', dob: '2004-02-17', department: 'CSE', year: 3, cgpa: 6.8, attendance: 79, address: 'Erode' },
  { id: 7, rollNo: '22EC031', name: 'Harini V', email: 'harini@college.edu', phone: '9776655443', gender: 'Female', dob: '2004-07-09', department: 'ECE', year: 3, cgpa: 8.0, attendance: 85, address: 'Tirunelveli' },
  { id: 8, rollNo: '23ME040', name: 'Rahul P', email: 'rahul@college.edu', phone: '9665544332', gender: 'Male', dob: '2005-09-25', department: 'MECH', year: 2, cgpa: 7.9, attendance: 82, address: 'Vellore' }
]

export const seedSubjects = [
  { id: 1, code: 'CS301', name: 'Database Management Systems', department: 'CSE', year: 3, credits: 4, faculty: 'Dr. Meena R' },
  { id: 2, code: 'CS302', name: 'Computer Networks', department: 'CSE', year: 3, credits: 3, faculty: 'Mr. Suresh K' },
  { id: 3, code: 'EC301', name: 'Digital Signal Processing', department: 'ECE', year: 3, credits: 4, faculty: 'Dr. Anitha P' },
  { id: 4, code: 'ME201', name: 'Thermodynamics', department: 'MECH', year: 2, credits: 4, faculty: 'Dr. Ravi S' },
  { id: 5, code: 'IT101', name: 'Programming in C', department: 'IT', year: 1, credits: 3, faculty: 'Ms. Kavya M' }
]

// Sample attendance and marks so the reports have something to show
const n = (a, b, c) => (a * 7 + b * 3 + c * 5) % 10
const DATES = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10']
export const seedRecords = []
export const seedMarks = []
seedSubjects.forEach((sub) => {
  const cls = seed.filter((s) => s.department === sub.department && s.year === sub.year)
  DATES.forEach((date, k) => {
    const statuses = {}
    cls.forEach((s) => { statuses[s.id] = n(s.id, sub.id, k) < (s.id === 3 ? 4 : 1) ? 'A' : 'P' })
    seedRecords.push({ id: `${date}_${sub.id}`, date, subjectId: sub.id, statuses })
  })
  EXAMS.slice(0, 2).forEach((ex, k) => {
    const marks = {}
    cls.forEach((s) => { marks[s.id] = Math.round(ex.max * (0.4 + n(s.id, sub.id, k) * 0.06)) })
    seedMarks.push({ id: `${ex.name}_${sub.id}`, exam: ex.name, subjectId: sub.id, max: ex.max, marks })
  })
})
