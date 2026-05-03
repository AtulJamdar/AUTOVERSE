import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/login', form)
      login(res.data)
      navigate(res.data.role === 'ADMIN' ? '/admin' : '/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="av-auth-wrap">
      <div className="av-auth-box">
        <Link to="/" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '1.5rem', letterSpacing: '0.08em' }}>
          AUTO<span className="text-accent">VERSE</span>
        </Link>
        <h2 className="mt-3">Welcome Back</h2>
        <p className="av-auth-subtitle">Sign in to your account</p>
        {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="av-label">Email</label>
            <input type="email" className="form-control av-form-control" required value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
          </div>
          <div className="mb-3">
            <label className="av-label">Password</label>
            <input type="password" className="form-control av-form-control" required value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
          </div>
          <div className="d-flex justify-content-end mb-4">
            <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--av-muted)' }}>
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn-av w-100" style={{ padding: '0.85rem', fontSize: '1rem' }} disabled={loading}>
            {loading ? <><span className="spinner-border spinner-border-sm me-2" />Signing In...</> : 'Sign In'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--av-muted)' }}>
          Don't have an account? <Link to="/signup" className="text-accent">Register</Link>
        </p>
      </div>
    </div>
  )
}