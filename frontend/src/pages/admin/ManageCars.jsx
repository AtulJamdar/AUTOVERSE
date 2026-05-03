import { useEffect, useState } from 'react'
import api from '../../api/axios'

const emptyForm = { name: '', type: 'SUV', price: '', description: '' }

export default function ManageCars() {
  const [cars, setCars] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [image, setImage] = useState(null)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchCars = () => api.get('/cars').then(res => setCars(res.data)).catch(() => {})

  useEffect(() => { fetchCars() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const fd = new FormData()
      fd.append('car', new Blob([JSON.stringify({ ...form, price: parseFloat(form.price) })], { type: 'application/json' }))
      if (image) fd.append('image', image)
      if (editId) {
        await api.put(`/admin/cars/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        setSuccess('Car updated successfully.')
      } else {
        await api.post('/admin/cars', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        setSuccess('Car added successfully.')
      }
      setForm(emptyForm)
      setImage(null)
      setEditId(null)
      setShowForm(false)
      fetchCars()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (car) => {
    setForm({ name: car.name, type: car.type, price: car.price, description: car.description })
    setEditId(car.id)
    setShowForm(true)
    setSuccess('')
    setError('')
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car?')) return
    await api.delete(`/admin/cars/${id}`)
    fetchCars()
  }

  return (
    <div>
      <div className="av-admin-header d-flex justify-content-between align-items-center">
        <div>
          <h3>Manage Cars</h3>
          <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem', margin: 0 }}>Add, edit, and remove car listings</p>
        </div>
        <button className="btn-av" onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); setError(''); setSuccess('') }}>
          <i className={`bi bi-${showForm ? 'x' : 'plus'} me-1`}></i>{showForm ? 'Cancel' : 'Add Car'}
        </button>
      </div>

      {success && <div className="av-alert av-alert-success mb-4">{success}</div>}
      {error && <div className="av-alert av-alert-danger mb-4">{error}</div>}

      {showForm && (
        <div style={{ background: 'var(--av-card)', border: '1px solid var(--av-border)', borderRadius: '4px', padding: '1.75rem', marginBottom: '2rem' }}>
          <h5 style={{ marginBottom: '1.5rem' }}>{editId ? 'Edit Car' : 'Add New Car'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="av-label">Car Name</label>
                <input className="form-control av-form-control" required value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Nexus X5" />
              </div>
              <div className="col-md-3">
                <label className="av-label">Type</label>
                <select className="form-control av-form-control av-select" value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}>
                  {['SUV', 'Sedan', 'Hatchback'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="col-md-3">
                <label className="av-label">Price (USD)</label>
                <input type="number" className="form-control av-form-control" required value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })} placeholder="35000" />
              </div>
              <div className="col-12">
                <label className="av-label">Description</label>
                <textarea className="form-control av-form-control" rows={3} required value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Car description..." />
              </div>
              <div className="col-md-6">
                <label className="av-label">Car Image</label>
                <input type="file" accept="image/*" className="form-control av-form-control"
                  onChange={e => setImage(e.target.files[0])} />
              </div>
              <div className="col-12">
                <button type="submit" className="btn-av" style={{ padding: '0.7rem 2rem' }} disabled={loading}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : (editId ? 'Update Car' : 'Add Car')}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table className="av-table">
          <thead>
            <tr>
              <th>Image</th><th>Name</th><th>Type</th><th>Price</th><th>Added</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--av-muted)' }}>No cars added yet.</td></tr>
            ) : cars.map(car => (
              <tr key={car.id}>
                <td>
                  <img src={car.imagePath || `https://placehold.co/60x40/16191f/e8272b?text=CAR`} alt={car.name}
                    style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: '2px' }} />
                </td>
                <td style={{ color: 'var(--av-white)', fontWeight: 600 }}>{car.name}</td>
                <td><span className="av-badge" style={{ background: 'rgba(232,39,43,0.1)', color: 'var(--av-accent)' }}>{car.type}</span></td>
                <td>${car.price?.toLocaleString()}</td>
                <td>{car.createdAt ? new Date(car.createdAt).toLocaleDateString() : '—'}</td>
                <td>
                  <button onClick={() => handleEdit(car)} className="btn-av-outline" style={{ padding: '0.3rem 0.9rem', fontSize: '0.8rem', marginRight: '0.5rem' }}>
                    <i className="bi bi-pencil"></i>
                  </button>
                  <button onClick={() => handleDelete(car.id)} style={{ background: 'rgba(232,39,43,0.1)', color: 'var(--av-accent)', border: '1px solid rgba(232,39,43,0.2)', borderRadius: '2px', padding: '0.3rem 0.9rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}