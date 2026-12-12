# Student Management System (React + Vite)

## Run
npm install
npm run dev

## Features
- Overview: total students, average CGPA and attendance, department breakdown, low-attendance list
- Add / edit / delete students with validation (unique roll no, email, 10-digit phone, CGPA 0–10, attendance 0–100)
- Search, filter by department and year, sortable columns, pagination
- Student detail popup, delete confirmation, toast messages
- Export filtered list to CSV
- Data saved in browser localStorage

## Added features
- Page routing (react-router-dom) and shared data in src/context/StudentContext.jsx
- Subjects: add, edit, delete subjects per department and year
- Attendance: mark daily attendance per subject; student attendance % is calculated automatically
- Marks: enter Internal 1, Internal 2 and Semester marks; grades O / A+ / A / B+ / B / U (pass mark 50%)
- Reports: charts (CGPA by department, attendance bands, subject averages, grade distribution) and a printable student report card
- "Reset sample data" in the sidebar restores the demo data
