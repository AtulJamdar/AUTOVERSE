import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg av-navbar fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          AUTO<span>VERSE</span>
        </Link>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
          style={{ color: 'var(--av-silver)' }}>
          <i className="bi bi-list fs-2"></i>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-1">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/cars">Models</NavLink></li>
            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/admin">Admin</NavLink>
                  </li>
                )}
                <li className="nav-item ms-2">
                  <span className="text-silver" style={{ fontSize: '0.85rem', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.05em' }}>
                    <i className="bi bi-person-circle me-1"></i>{user.fullName}
                  </span>
                </li>
                <li className="nav-item ms-2">
                  <button className="btn-av-outline" style={{ padding: '0.4rem 1.2rem' }} onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-2">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>
                <li className="nav-item ms-1">
                  <Link className="btn-av" to="/signup">Get Started</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}