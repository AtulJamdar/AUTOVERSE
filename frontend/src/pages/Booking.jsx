import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Booking() {
  const { carId } = useParams()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', preferredDate: '', message: '' })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get(`/cars/${carId}`).then(res => setCar(res.data)).catch(() => navigate('/cars'))
    window.scrollTo(0, 0)
  }, [carId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api.post('/bookings', { ...form, carId: parseInt(carId), preferredDate: form.preferredDate })
      setSuccess('Test drive booked successfully! We will contact you shortly.')
      setForm({ name: '', phone: '', preferredDate: '', message: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ paddingTop: '90px', minHeight: '100vh' }}>
      <div style={{ background: 'var(--av-black)', padding: '3rem 0', borderBottom: '1px solid var(--av-border)' }}>
        <div className="container">
          <p className="av-section-label">Schedule Your Experience</p>
          <h2 style={{ margin: 0 }}>Book a Test Drive</h2>
          {car && <p style={{ color: 'var(--av-muted)', marginTop: '0.5rem' }}>for {car.name}</p>}
        </div>
      </div>
      <div className="av-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              {success && <div className="av-alert av-alert-success mb-4">{success}</div>}
              {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="av-label">Full Name</label>
                  <input className="form-control av-form-control" required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                </div>
                <div className="mb-3">
                  <label className="av-label">Phone Number</label>
                  <input className="form-control av-form-control" required value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 000 0000" />
                </div>
                <div className="mb-3">
                  <label className="av-label">Preferred Date</label>
                  <input type="date" className="form-control av-form-control" required value={form.preferredDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setForm({ ...form, preferredDate: e.target.value })} />
                </div>
                <div className="mb-4">
                  <label className="av-label">Message (Optional)</label>
                  <textarea className="form-control av-form-control" rows={3} value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Any special requests or questions?" />
                </div>
                <button type="submit" className="btn-av w-100" style={{ padding: '0.85rem', fontSize: '1rem' }} disabled={loading}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" />Processing...</> : 'Confirm Booking'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}