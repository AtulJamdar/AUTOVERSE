import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../api/axios'

export default function VerifyEmail() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!token) { setStatus('error'); setMessage('No verification token provided.'); return }
    api.get(`/auth/verify?token=${token}`)
      .then(res => { setStatus('success'); setMessage(res.data.message) })
      .catch(err => { setStatus('error'); setMessage(err.response?.data?.message || 'Verification failed.') })
  }, [token])

  return (
    <div className="av-auth-wrap">
      <div className="av-auth-box text-center">
        <Link to="/" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '1.5rem', letterSpacing: '0.08em' }}>
          AUTO<span className="text-accent">VERSE</span>
        </Link>
        <div style={{ marginTop: '2rem' }}>
          {status === 'loading' && (
            <>
              <div className="loading-spinner" style={{ margin: '2rem auto' }} />
              <p style={{ color: 'var(--av-muted)' }}>Verifying your email…</p>
            </>
          )}
          {status === 'success' && (
            <>
              <i className="bi bi-check-circle-fill text-accent" style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}></i>
              <h3>Email Verified!</h3>
              <p style={{ color: 'var(--av-muted)', marginBottom: '2rem' }}>{message}</p>
              <Link to="/login" className="btn-av" style={{ padding: '0.7rem 2rem' }}>Go to Login</Link>
            </>
          )}
          {status === 'error' && (
            <>
              <i className="bi bi-x-circle-fill" style={{ fontSize: '3rem', color: 'var(--av-accent)', display: 'block', marginBottom: '1rem' }}></i>
              <h3>Verification Failed</h3>
              <p style={{ color: 'var(--av-muted)', marginBottom: '2rem' }}>{message}</p>
              <Link to="/signup" className="btn-av" style={{ padding: '0.7rem 2rem' }}>Register Again</Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}