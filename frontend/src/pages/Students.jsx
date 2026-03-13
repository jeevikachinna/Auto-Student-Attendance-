import { useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import Navbar from '../components/dashboard/Navbar'
import { getStudents, addStudent, deleteStudent } from '../services/api'

export default function Students() {
  const [students, setStudents] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    rollNo: '', name: '', email: '',
    department: 'CSE', batch: '2022-2026', section: 'A', phone: ''
  })

  useEffect(() => { fetchStudents() }, [])

  const fetchStudents = async () => {
    try { const res = await getStudents(); setStudents(res.data) } catch {}
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    await addStudent(form)
    setShowForm(false)
    setForm({ rollNo: '', name: '', email: '', department: 'CSE', batch: '2022-2026', section: 'A', phone: '' })
    fetchStudents()
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      await deleteStudent(id)
      fetchStudents()
    }
  }

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 220, flex: 1 }}>
        <Navbar title="Students" />
        <div style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>All Students ({students.length})</h2>
            <button onClick={() => setShowForm(!showForm)} style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none', color: '#fff', padding: '9px 20px',
              borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer'
            }}>+ Add Student</button>
          </div>

          {showForm && (
            <div style={{ background: '#0f172a', border: '1px solid #6366f1', borderRadius: 16, padding: 24, marginBottom: 20 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15 }}>Add New Student</h3>
              <form onSubmit={handleAdd}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                  {[
                    { key: 'rollNo', label: 'Roll No',  placeholder: 'CS22001' },
                    { key: 'name',   label: 'Name',     placeholder: 'Student Name' },
                    { key: 'email',  label: 'Email',    placeholder: 'email@college.edu' },
                    { key: 'phone',  label: 'Phone',    placeholder: '9876543210' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 4 }}>{f.label}</label>
                      <input placeholder={f.placeholder} value={form[f.key]}
                        onChange={e => setForm({ ...form, [f.key]: e.target.value })} required
                        style={{ width: '100%', padding: '9px 12px', borderRadius: 8, background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0', fontSize: 13, boxSizing: 'border-box' }} />
                    </div>
                  ))}
                  {[
                    { key: 'department', label: 'Department', options: ['CSE','ECE','MECH','CIVIL','IT'] },
                    { key: 'batch',      label: 'Batch',      options: ['2021-2025','2022-2026','2023-2027'] },
                    { key: 'section',    label: 'Section',    options: ['A','B','C'] },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 4 }}>{f.label}</label>
                      <select value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: 8, background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0', fontSize: 13 }}>
                        {f.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                  <button type="submit" style={{ background: '#22c55e', border: 'none', color: '#fff', padding: '9px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Save Student</button>
                  <button type="button" onClick={() => setShowForm(false)} style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8', padding: '9px 20px', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#0a0f1e' }}>
                  {['Roll No','Name','Email','Department','Batch','Section','Action'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, color: '#64748b', fontWeight: 600, borderBottom: '1px solid #1e293b' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>No students yet. Click "Add Student"!</td></tr>
                ) : students.map((s, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ padding: '13px 16px', fontSize: 13, color: '#6366f1', fontWeight: 600 }}>{s.rollNo}</td>
                    <td style={{ padding: '13px 16px', fontSize: 13, fontWeight: 600 }}>{s.name}</td>
                    <td style={{ padding: '13px 16px', fontSize: 13, color: '#94a3b8' }}>{s.email}</td>
                    <td style={{ padding: '13px 16px', fontSize: 13 }}>{s.department}</td>
                    <td style={{ padding: '13px 16px', fontSize: 13, color: '#94a3b8' }}>{s.batch}</td>
                    <td style={{ padding: '13px 16px', fontSize: 13 }}>{s.section}</td>
                    <td style={{ padding: '13px 16px' }}>
                      <button onClick={() => handleDelete(s.id)} style={{ background: '#450a0a', border: 'none', color: '#ef4444', padding: '5px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
