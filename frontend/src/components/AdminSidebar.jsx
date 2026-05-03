import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminSidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const links = [
    { to: '/admin', label: 'Analytics', icon: 'bi-bar-chart-line', end: true },
    { to: '/admin/cars', label: 'Manage Cars', icon: 'bi-car-front' },
    { to: '/admin/users', label: 'Manage Users', icon: 'bi-people' },
  ]

  return (
    <div className="av-sidebar">
      <div className="sidebar-brand">
        <h5>AUTO<span style={{ color: 'var(--av-accent)' }}>VERSE</span></h5>
        <small>Admin Panel</small>
      </div>
      <nav className="flex-grow-1">
        {links.map(({ to, label, icon, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => `av-sidebar-link${isActive ? ' active' : ''}`}>
            <i className={`bi ${icon}`}></i>
            {label}
          </NavLink>
        ))}
      </nav>
      <div style={{ padding: '1.5rem', borderTop: '1px solid var(--av-border)' }}>
        <NavLink to="/" className="av-sidebar-link" style={{ marginBottom: '0.5rem' }}>
          <i className="bi bi-house"></i>Back to Site
        </NavLink>
        <button onClick={handleLogout} className="av-sidebar-link w-100 border-0"
          style={{ background: 'none', textAlign: 'left', cursor: 'pointer' }}>
          <i className="bi bi-box-arrow-left"></i>Logout
        </button>
      </div>
    </div>
  )
}