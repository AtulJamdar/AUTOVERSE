import { useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function ResetPassword() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = searchParams.get('token')
  const [form, setForm] = useState({ newPassword: '', confirm: '' })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.newPassword !== form.confirm) { setError("Passwords don't match."); return }
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/reset-password', { token, newPassword: form.newPassword })
      setSuccess(res.data.message)
      setTimeout(() => navigate('/login'), 2500)
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed.')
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
        <h2 className="mt-3">Reset Password</h2>
        <p className="av-auth-subtitle">Set your new password below</p>
        {success ? (
          <div className="av-alert av-alert-success">
            <i className="bi bi-check-circle me-2"></i>{success} Redirecting to login…
          </div>
        ) : (
          <>
            {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}
            {!token && <div className="av-alert av-alert-danger">Invalid or missing reset token.</div>}
            {token && (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="av-label">New Password</label>
                  <input type="password" className="form-control av-form-control" required minLength={6} value={form.newPassword}
                    onChange={e => setForm({ ...form, newPassword: e.target.value })} placeholder="Min. 6 characters" />
                </div>
                <div className="mb-4">
                  <label className="av-label">Confirm Password</label>
                  <input type="password" className="form-control av-form-control" required value={form.confirm}
                    onChange={e => setForm({ ...form, confirm: e.target.value })} placeholder="Repeat password" />
                </div>
                <button type="submit" className="btn-av w-100" style={{ padding: '0.85rem', fontSize: '1rem' }} disabled={loading}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" />Resetting...</> : 'Reset Password'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  )
}