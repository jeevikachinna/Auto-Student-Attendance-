import { useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import Navbar from '../components/dashboard/Navbar'
import { getStudents, markAttendance } from '../services/api'

export default function Attendance() {
  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [subject, setSubject] = useState('CS301')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    getStudents().then(r => {
      setStudents(r.data)
      const init = {}
      r.data.forEach(s => { init[s.id] = 'PRESENT' })
      setAttendance(init)
    }).catch(() => {})
  }, [])

  const toggle = (id) => {
    setAttendance(prev => ({ ...prev, [id]: prev[id] === 'PRESENT' ? 'ABSENT' : 'PRESENT' }))
  }

  const handleSave = async () => {
    const list = students.map(s => ({
      studentId: s.id,
      subjectCode: subject,
      date: new Date().toISOString().split('T')[0],
      status: attendance[s.id] || 'ABSENT',
      department: s.department,
      section: s.section
    }))
    await markAttendance(list)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const presentCount = Object.values(attendance).filter(v => v === 'PRESENT').length

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 220, flex: 1 }}>
        <Navbar title="Mark Attendance" />
        <div style={{ padding: 28 }}>
          {saved && (
            <div style={{ background: '#14532d', border: '1px solid #22c55e', color: '#22c55e', padding: '12px 20px', borderRadius: 10, marginBottom: 20, fontWeight: 600 }}>
              ✅ Attendance saved successfully!
            </div>
          )}
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 20, marginBottom: 20, display: 'flex', gap: 16, alignItems: 'flex-end' }}>
            <div>
              <label style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 6 }}>Subject</label>
              <select value={subject} onChange={e => setSubject(e.target.value)}
                style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0', padding: '9px 14px', borderRadius: 8, fontSize: 13 }}>
                {['CS301','CS302','MA301','PH301','EN301'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ fontSize: 14, color: '#94a3b8' }}>
              Present: <span style={{ color: '#22c55e', fontWeight: 700 }}>{presentCount}</span> / <span style={{ fontWeight: 700 }}>{students.length}</span>
            </div>
            <button onClick={handleSave} style={{ marginLeft: 'auto', background: 'linear-gradient(135deg, #22c55e, #16a34a)', border: 'none', color: '#fff', padding: '9px 24px', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              Save Attendance
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
            {students.map((s) => (
              <div key={s.id} onClick={() => toggle(s.id)} style={{
                background: attendance[s.id] === 'PRESENT' ? '#14532d' : '#450a0a',
                border: `1px solid ${attendance[s.id] === 'PRESENT' ? '#22c55e' : '#ef4444'}`,
                borderRadius: 12, padding: '14px 16px', cursor: 'pointer',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{s.rollNo}</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                </div>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: attendance[s.id] === 'PRESENT' ? '#22c55e' : '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>
                  {attendance[s.id] === 'PRESENT' ? '✓' : '✗'}
                </div>
              </div>
            ))}
            {students.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: '#64748b' }}>
                No students found. Add students first!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
