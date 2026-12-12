import { useState } from 'react'
import { DEPARTMENTS, YEARS, emptyStudent } from '../data'

function validate(f, students) {
  const e = {}
  if (!f.rollNo.trim()) e.rollNo = 'Enter a roll number'
  else if (students.some((s) => s.rollNo.toLowerCase() === f.rollNo.trim().toLowerCase() && s.id !== f.id)) e.rollNo = 'This roll number already exists'
  if (f.name.trim().length < 3) e.name = 'Name must be at least 3 characters'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address'
  if (!/^\d{10}$/.test(f.phone)) e.phone = 'Phone must be 10 digits'
  if (!f.dob) e.dob = 'Choose a date of birth'
  if (f.cgpa === '' || f.cgpa < 0 || f.cgpa > 10) e.cgpa = 'CGPA must be between 0 and 10'
  if (f.attendance === '' || f.attendance < 0 || f.attendance > 100) e.attendance = 'Attendance must be 0–100'
  return e
}

export default function StudentForm({ initial, students, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyStudent)
  const [errors, setErrors] = useState({})
  const set = (k) => (ev) => setForm({ ...form, [k]: ev.target.value })

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(form, students)
    setErrors(e)
    if (Object.keys(e).length) return
    onSave({ ...form, rollNo: form.rollNo.trim().toUpperCase(), year: Number(form.year), cgpa: Number(form.cgpa), attendance: Number(form.attendance) })
  }

  const field = (k, label, type = 'text', extra = {}) => (
    <label className={errors[k] ? 'invalid' : ''}>
      {label}
      <input type={type} value={form[k]} onChange={set(k)} {...extra} />
      {errors[k] && <small>{errors[k]}</small>}
    </label>
  )

  return (
    <section>
      <h1 className="page-title">{initial ? `Edit ${initial.name}` : 'Add a student'}</h1>
      <form className="panel form" onSubmit={submit} noValidate>
        {field('rollNo', 'Roll number')}
        {field('name', 'Full name')}
        {field('email', 'Email', 'email')}
        {field('phone', 'Phone', 'tel')}
        {field('dob', 'Date of birth', 'date')}
        <label>Gender
          <select value={form.gender} onChange={set('gender')}><option>Male</option><option>Female</option><option>Other</option></select>
        </label>
        <label>Department
          <select value={form.department} onChange={set('department')}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select>
        </label>
        <label>Year
          <select value={form.year} onChange={set('year')}>{YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}</select>
        </label>
        {field('cgpa', 'CGPA', 'number', { step: '0.01', min: 0, max: 10 })}
        {field('attendance', 'Attendance %', 'number', { min: 0, max: 100 })}
        <label className="wide">Address<textarea rows="2" value={form.address} onChange={set('address')} /></label>
        <div className="actions wide">
          <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn">{initial ? 'Save changes' : 'Add student'}</button>
        </div>
      </form>
    </section>
  )
}
