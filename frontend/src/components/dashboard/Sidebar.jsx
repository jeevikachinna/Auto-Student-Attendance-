import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const menu = [
  { icon: '🏠', label: 'Dashboard',  path: '/dashboard' },
  { icon: '🎓', label: 'Students',   path: '/students' },
  { icon: '✅', label: 'Attendance', path: '/attendance' },
  { icon: '📊', label: 'Analytics',  path: '/analytics' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  return (
    <div style={{
      width: 220, minHeight: '100vh', background: '#0f172a',
      borderRight: '1px solid #1e293b', display: 'flex',
      flexDirection: 'column', padding: '24px 0',
      position: 'fixed', left: 0, top: 0
    }}>
      <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
          }}>🎓</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>AttendIQ</div>
            <div style={{ fontSize: 11, color: '#64748b', textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, padding: '16px 12px' }}>
        {menu.map((item) => (
          <div key={item.path} onClick={() => navigate(item.path)} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 10, marginBottom: 4,
            cursor: 'pointer', fontSize: 14,
            background: location.pathname === item.path
              ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
            color: location.pathname === item.path ? '#fff' : '#94a3b8',
            fontWeight: location.pathname === item.path ? 600 : 400,
          }}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: '0 12px' }}>
        <div onClick={logout} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '10px 12px', borderRadius: 10,
          cursor: 'pointer', color: '#ef4444', fontSize: 14
        }}>
          <span>🚪</span><span>Logout</span>
        </div>
      </div>
    </div>
  )
}
