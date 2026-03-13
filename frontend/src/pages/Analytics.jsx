import { useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import Navbar from '../components/dashboard/Navbar'
import { getStudents, getStudentAnalytics } from '../services/api'

export default function Analytics() {
  const [students, setStudents] = useState([])
  const [analytics, setAnalytics] = useState({})

  useEffect(() => {
    getStudents().then(async r => {
      setStudents(r.data)
      const data = {}
      for (const s of r.data) {
        try { const res = await getStudentAnalytics(s.id); data[s.id] = res.data } catch {}
      }
      setAnalytics(data)
    }).catch(() => {})
  }, [])

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 220, flex: 1 }}>
        <Navbar title="Analytics" />
        <div style={{ padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
            {[
              { label: 'Total Students',      value: students.length,                                        color: '#6366f1', icon: '🎓' },
              { label: 'Good Attendance ≥75%', value: Object.values(analytics).filter(a => !a.isLow).length, color: '#22c55e', icon: '✅' },
              { label: 'Low Attendance <75%',  value: Object.values(analytics).filter(a =>  a.isLow).length, color: '#ef4444', icon: '⚠️' },
            ].map((c, i) => (
              <div key={i} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 20 }}>
                <div style={{ fontSize: 28 }}>{c.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: c.color }}>{c.value}</div>
                <div style={{ fontSize: 13, color: '#64748b' }}>{c.label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #1e293b' }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Student-wise Analytics</h3>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#0a0f1e' }}>
                  {['Roll No','Name','Dept','Present','Total','Percentage','Status'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, color: '#64748b', fontWeight: 600, borderBottom: '1px solid #1e293b' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => {
                  const a = analytics[s.id]
                  const pct = a?.percentage || 0
                  return (
                    <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: '#6366f1', fontWeight: 600 }}>{s.rollNo}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600 }}>{s.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: '#94a3b8' }}>{s.department}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: '#22c55e' }}>{a?.present || 0}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{a?.total || 0}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 80, height: 6, background: '#1e293b', borderRadius: 3 }}>
                            <div style={{ width: `${pct}%`, height: '100%', borderRadius: 3, background: pct >= 75 ? '#22c55e' : '#ef4444' }} />
                          </div>
                          <span style={{ fontSize: 13, fontWeight: 700, color: pct >= 75 ? '#22c55e' : '#ef4444' }}>{pct}%</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: pct >= 75 ? '#14532d' : '#450a0a', color: pct >= 75 ? '#22c55e' : '#ef4444' }}>
                          {pct >= 75 ? '✓ Good' : '⚠ Low'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {students.length === 0 && (
                  <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>No data yet!</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
