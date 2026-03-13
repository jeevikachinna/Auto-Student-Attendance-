import { useAuth } from '../../context/AuthContext'

export default function Navbar({ title }) {
  const { user } = useAuth()
  return (
    <div style={{
      height: 60, background: '#0f172a',
      borderBottom: '1px solid #1e293b',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px', position: 'sticky', top: 0, zIndex: 10
    }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{title}</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{user?.name}</div>
          <div style={{ fontSize: 11, color: '#64748b', textTransform: 'capitalize' }}>{user?.role}</div>
        </div>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #ec4899)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
        }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </div>
  )
}
