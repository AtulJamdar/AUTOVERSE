import { Link } from 'react-router-dom'

export default function CarCard({ car }) {
  return (
    <div className="av-card h-100">
      <img
        src={car.imagePath ? car.imagePath : `https://placehold.co/600x400/16191f/e8272b?text=${encodeURIComponent(car.name)}`}
        alt={car.name}
      />
      <div className="card-body">
        <p className="car-type">{car.type}</p>
        <h5 className="car-name">{car.name}</h5>
        <p style={{ color: 'var(--av-muted)', fontSize: '0.85rem', minHeight: '2.8em', fontWeight: 300 }}>
          {car.description?.substring(0, 80)}...
        </p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="car-price">${car.price?.toLocaleString()}</span>
          <Link to={`/cars/${car.id}`} className="btn-av" style={{ padding: '0.45rem 1.2rem', fontSize: '0.8rem' }}>
            Explore
          </Link>
        </div>
      </div>
    </div>
  )
}