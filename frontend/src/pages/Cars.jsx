import { useEffect, useState } from 'react'
import api from '../api/axios'
import CarCard from '../components/CarCard'

const TYPES = ['All', 'SUV', 'Sedan', 'Hatchback']

export default function Cars() {
  const [cars, setCars] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const url = filter === 'All' ? '/cars' : `/cars?type=${filter}`
    setLoading(true)
    api.get(url).then(res => setCars(res.data)).catch(() => {}).finally(() => setLoading(false))
  }, [filter])

  return (
    <div style={{ paddingTop: '90px' }}>
      <div style={{ background: 'var(--av-black)', padding: '3rem 0', borderBottom: '1px solid var(--av-border)' }}>
        <div className="container">
          <p className="av-section-label">Our Collection</p>
          <h2 style={{ margin: 0 }}>All Models</h2>
        </div>
      </div>
      <div className="av-section">
        <div className="container">
          {/* Filter */}
          <div className="d-flex gap-2 flex-wrap mb-5">
            {TYPES.map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '2px',
                  border: '1.5px solid',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  borderColor: filter === type ? 'var(--av-accent)' : 'var(--av-border)',
                  background: filter === type ? 'var(--av-accent)' : 'transparent',
                  color: filter === type ? '#fff' : 'var(--av-muted)',
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-spinner" />
          ) : cars.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--av-muted)' }}>
              <i className="bi bi-car-front" style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}></i>
              No models found for this category.
            </div>
          ) : (
            <div className="row g-4">
              {cars.map(car => (
                <div key={car.id} className="col-md-4 col-sm-6">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}