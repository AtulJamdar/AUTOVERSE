import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/forgot-password', { email })
      setSuccess(res.data.message)
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed.')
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
        <h2 className="mt-3">Forgot Password</h2>
        <p className="av-auth-subtitle">Enter your email to receive a reset link</p>
        {success ? (
          <div className="av-alert av-alert-success">
            <i className="bi bi-envelope-check me-2"></i>{success}
          </div>
        ) : (
          <>
            {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="av-label">Email Address</label>
                <input type="email" className="form-control av-form-control" required value={email}
                  onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <button type="submit" className="btn-av w-100" style={{ padding: '0.85rem', fontSize: '1rem' }} disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Sending...</> : 'Send Reset Link'}
              </button>
            </form>
          </>
        )}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--av-muted)' }}>
          <Link to="/login" className="text-accent"><i className="bi bi-arrow-left me-1"></i>Back to Login</Link>
        </p>
      </div>
    </div>
  )
}