import { useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import Navbar from '../components/dashboard/Navbar'
import { getSummary } from '../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const chartData = [
  { month: 'Oct', present: 88 },
  { month: 'Nov', present: 76 },
  { month: 'Dec', present: 85 },
  { month: 'Jan', present: 91 },
  { month: 'Feb', present: 79 },
  { month: 'Mar', present: 87 },
]

export default function Dashboard() {
  const [summary, setSummary] = useState({ totalStudents: 0, totalRecords: 0 })

  useEffect(() => {
    getSummary().then(r => setSummary(r.data)).catch(() => {})
  }, [])

  const cards = [
    { label: 'Total Students',      value: summary.totalStudents, icon: '🎓', color: '#6366f1' },
    { label: 'Attendance Records',  value: summary.totalRecords,  icon: '📋', color: '#22c55e' },
    { label: 'Today Present',       value: '87%',                  icon: '✅', color: '#f59e0b' },
    { label: 'Below 75%',           value: '0',                    icon: '⚠️', color: '#ef4444' },
  ]

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 220, flex: 1 }}>
        <Navbar title="Dashboard" />
        <div style={{ padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
            {cards.map((c, i) => (
              <div key={i} style={{
                background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 20
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
                <div style={{ fontSize: 13, color: '#64748b' }}>{c.label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 24 }}>
            <h3 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 700 }}>Monthly Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData} barSize={30}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                <Bar dataKey="present" fill="#6366f1" radius={[6,6,0,0]} name="Present %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
