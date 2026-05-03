import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import CarCard from '../components/CarCard'

export default function Home() {
  const [cars, setCars] = useState([])

  useEffect(() => {
    api.get('/cars').then(res => setCars(res.data.slice(0, 3))).catch(() => {})
    window.scrollTo(0, 0)
  }, [])

  const stats = [
    { value: '50+', label: 'Models Available' },
    { value: '120K+', label: 'Happy Customers' },
    { value: '15+', label: 'Years Excellence' },
    { value: '98%', label: 'Satisfaction Rate' },
  ]

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* Hero */}
      <section className="av-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <p className="av-hero-eyebrow">
                <i className="bi bi-diamond-fill me-2"></i>The Future of Driving
              </p>
              <h1>Drive <em>Beyond</em><br />Limits</h1>
              <p>
                Discover our exclusive lineup of precision-engineered vehicles.
                From electrifying SUVs to sleek sedans — every model is built for the extraordinary.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/cars" className="btn-av" style={{ padding: '0.8rem 2.5rem', fontSize: '1rem' }}>
                  Explore Models
                </Link>
                <Link to="/signup" className="btn-av-outline" style={{ padding: '0.8rem 2.5rem', fontSize: '1rem' }}>
                  Book Test Drive
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--av-black)', borderTop: '1px solid var(--av-border)', borderBottom: '1px solid var(--av-border)', padding: '2.5rem 0' }}>
        <div className="container">
          <div className="row text-center g-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="col-6 col-md-3">
                <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--av-accent)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--av-muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginTop: '0.3rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="av-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="av-section-label">Our Lineup</p>
            <h2>Featured Models</h2>
            <p className="lead mx-auto">Handpicked vehicles that define performance, luxury, and innovation.</p>
          </div>
          {cars.length > 0 ? (
            <div className="row g-4">
              {cars.map(car => (
                <div key={car.id} className="col-md-4">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--av-muted)' }}>No models available yet.</p>
          )}
          <div className="text-center mt-5">
            <Link to="/cars" className="btn-av" style={{ padding: '0.8rem 2.5rem', fontSize: '1rem' }}>
              View All Models
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="av-section" style={{ background: 'var(--av-black)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <p className="av-section-label">Why AutoVerse</p>
            <h2>Engineered for Excellence</h2>
          </div>
          <div className="row g-4">
            {[
              { icon: 'bi-shield-check', title: 'Safety First', desc: 'Every vehicle passes 200+ safety checks before reaching our showroom floor.' },
              { icon: 'bi-lightning-charge', title: 'Peak Performance', desc: 'From 0 to 100 in seconds. Our lineup is built to thrill on every road.' },
              { icon: 'bi-leaf', title: 'Eco-Conscious', desc: 'Leading the charge with hybrid and fully electric models for a greener future.' },
              { icon: 'bi-headset', title: '24/7 Support', desc: 'Our team is always available to help you with any questions or concerns.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="col-md-3 col-sm-6">
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <i className={`bi ${icon}`} style={{ fontSize: '2.5rem', color: 'var(--av-accent)', display: 'block', marginBottom: '1rem' }}></i>
                  <h5 style={{ marginBottom: '0.5rem' }}>{title}</h5>
                  <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem', fontWeight: 300 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--av-accent)', padding: '4rem 0' }}>
        <div className="container text-center">
          <h2 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Drive?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '2rem', fontSize: '1.1rem', fontWeight: 300 }}>
            Book a test drive today and experience the AutoVerse difference firsthand.
          </p>
          <Link to="/signup" style={{ background: '#fff', color: 'var(--av-accent)', padding: '0.8rem 2.5rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '2px', fontSize: '1rem' }}>
            Register Now
          </Link>
        </div>
      </section>
    </div>
  )
}