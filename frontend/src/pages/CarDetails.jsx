import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function CarDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    api.get(`/cars/${id}`).then(res => setCar(res.data)).catch(() => navigate('/cars')).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div style={{ paddingTop: '90px' }}><div className="loading-spinner" /></div>
  if (!car) return null

  return (
    <div style={{ paddingTop: '90px' }}>
      <div style={{ background: 'var(--av-black)', borderBottom: '1px solid var(--av-border)', padding: '2rem 0' }}>
        <div className="container">
          <nav style={{ fontSize: '0.85rem', color: 'var(--av-muted)' }}>
            <Link to="/" className="text-muted-av">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/cars" className="text-muted-av">Models</Link>
            <span className="mx-2">/</span>
            <span style={{ color: 'var(--av-white)' }}>{car.name}</span>
          </nav>
        </div>
      </div>

      <div className="av-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7">
              <img
                src={car.imagePath ? car.imagePath : `https://placehold.co/800x500/16191f/e8272b?text=${encodeURIComponent(car.name)}`}
                alt={car.name}
                style={{ width: '100%', borderRadius: '4px', border: '1px solid var(--av-border)' }}
              />
            </div>
            <div className="col-lg-5">
              <span className="av-badge" style={{ background: 'rgba(232,39,43,0.12)', color: 'var(--av-accent)', marginBottom: '1rem', display: 'inline-block' }}>
                {car.type}
              </span>
              <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{car.name}</h1>
              <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--av-accent)', marginBottom: '1.5rem' }}>
                ${car.price?.toLocaleString()}
              </div>
              <div className="av-divider" />
              <p style={{ color: 'var(--av-silver)', fontSize: '1rem', fontWeight: 300, lineHeight: 1.8, marginBottom: '2rem' }}>
                {car.description}
              </p>
              <div className="d-flex gap-3 flex-wrap">
                {user ? (
                  <Link to={`/booking/${car.id}`} className="btn-av" style={{ padding: '0.85rem 2.5rem', fontSize: '1rem' }}>
                    <i className="bi bi-calendar-check me-2"></i>Book Test Drive
                  </Link>
                ) : (
                  <Link to="/login" className="btn-av" style={{ padding: '0.85rem 2.5rem', fontSize: '1rem' }}>
                    Login to Book
                  </Link>
                )}
                <Link to="/cars" className="btn-av-outline" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
                  <i className="bi bi-arrow-left me-2"></i>Back
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}