import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/signup', form)
      setSuccess(res.data.message)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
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
        <h2 className="mt-3">Create Account</h2>
        <p className="av-auth-subtitle">Join the AutoVerse community</p>
        {success ? (
          <div className="av-alert av-alert-success">
            <i className="bi bi-envelope-check me-2"></i>{success}
          </div>
        ) : (
          <>
            {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="av-label">Full Name</label>
                <input className="form-control av-form-control" required value={form.fullName}
                  onChange={e => setForm({ ...form, fullName: e.target.value })} placeholder="John Doe" />
              </div>
              <div className="mb-3">
                <label className="av-label">Email</label>
                <input type="email" className="form-control av-form-control" required value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              </div>
              <div className="mb-4">
                <label className="av-label">Password</label>
                <input type="password" className="form-control av-form-control" required minLength={6} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Min. 6 characters" />
              </div>
              <button type="submit" className="btn-av w-100" style={{ padding: '0.85rem', fontSize: '1rem' }} disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating Account...</> : 'Create Account'}
              </button>
            </form>
          </>
        )}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--av-muted)' }}>
          Already have an account? <Link to="/login" className="text-accent">Sign In</Link>
        </p>
      </div>
    </div>
  )
}