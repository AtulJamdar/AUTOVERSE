import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Analytics() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/analytics').then(res => setStats(res.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: 'bi-people-fill', color: '#3b82f6' },
    { label: 'Total Cars', value: stats.totalCars, icon: 'bi-car-front-fill', color: 'var(--av-accent)' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: 'bi-calendar-check-fill', color: '#22c55e' },
  ] : []

  return (
    <div>
      <div className="av-admin-header">
        <h3>Analytics</h3>
        <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem', margin: 0 }}>Overview of your showroom performance</p>
      </div>
      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="row g-4">
          {cards.map(({ label, value, icon, color }) => (
            <div key={label} className="col-md-4">
              <div className="av-stat-card">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="stat-label">{label}</p>
                    <p className="stat-value" style={{ color }}>{value}</p>
                  </div>
                  <i className={`bi ${icon}`} style={{ fontSize: '2.5rem', color: 'var(--av-border)' }}></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}