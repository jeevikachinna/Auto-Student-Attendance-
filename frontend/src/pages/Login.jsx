import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginAPI } from '../services/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await loginAPI({ email, password })
      login(res.data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0f1e 0%, #1e1b4b 100%)'
    }}>
      <div style={{
        background: '#0f172a', border: '1px solid #1e293b',
        borderRadius: 20, padding: 40, width: '100%', maxWidth: 420
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 16, margin: '0 auto 12px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28
          }}>🎓</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>AttendIQ</h1>
          <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>College Attendance System</p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: '#1e293b', borderRadius: 10, padding: 4 }}>
          {['student', 'teacher', 'admin'].map(r => (
            <button key={r} onClick={() => setRole(r)} style={{
              flex: 1, padding: 8, borderRadius: 8, border: 'none',
              cursor: 'pointer', fontSize: 13, fontWeight: 600, textTransform: 'capitalize',
              background: role === r ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
              color: role === r ? '#fff' : '#64748b'
            }}>{r}</button>
          ))}
        </div>

        {error && (
          <div style={{
            background: '#450a0a', border: '1px solid #ef4444',
            color: '#ef4444', padding: '10px 14px',
            borderRadius: 8, fontSize: 13, marginBottom: 16
          }}>{error}</div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@college.edu" required
              style={{
                width: '100%', padding: '11px 14px', borderRadius: 10,
                background: '#1e293b', border: '1px solid #334155',
                color: '#e2e8f0', fontSize: 14, boxSizing: 'border-box'
              }} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" required
              style={{
                width: '100%', padding: '11px 14px', borderRadius: 10,
                background: '#1e293b', border: '1px solid #334155',
                color: '#e2e8f0', fontSize: 14, boxSizing: 'border-box'
              }} />
          </div>
          <button type="submit" disabled={loading} style={{
            width: '100%', padding: 12, borderRadius: 10, border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer'
          }}>
            {loading ? 'Logging in...' : `Login as ${role} →`}
          </button>
        </form>
      </div>
    </div>
  )
}
