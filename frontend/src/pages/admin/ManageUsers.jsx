import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = () => {
    setLoading(true)
    api.get('/admin/users').then(res => setUsers(res.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { fetchUsers() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return
    await api.delete(`/admin/users/${id}`)
    fetchUsers()
  }

  return (
    <div>
      <div className="av-admin-header">
        <h3>Manage Users</h3>
        <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem', margin: 0 }}>View and manage registered users</p>
      </div>
      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="av-table">
            <thead>
              <tr><th>ID</th><th>Full Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Action</th></tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--av-muted)' }}>No users found.</td></tr>
              ) : users.map(user => (
                <tr key={user.id}>
                  <td style={{ color: 'var(--av-muted)' }}>#{user.id}</td>
                  <td style={{ color: 'var(--av-white)', fontWeight: 600 }}>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="av-badge" style={{
                      background: user.role === 'ADMIN' ? 'rgba(232,39,43,0.1)' : 'rgba(59,130,246,0.1)',
                      color: user.role === 'ADMIN' ? 'var(--av-accent)' : '#60a5fa'
                    }}>{user.role}</span>
                  </td>
                  <td>
                    <span className="av-badge" style={{
                      background: user.enabled ? 'rgba(34,197,94,0.1)' : 'rgba(107,114,128,0.1)',
                      color: user.enabled ? '#86efac' : 'var(--av-muted)'
                    }}>{user.enabled ? 'Verified' : 'Pending'}</span>
                  </td>
                  <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</td>
                  <td>
                    <button onClick={() => handleDelete(user.id)} style={{ background: 'rgba(232,39,43,0.1)', color: 'var(--av-accent)', border: '1px solid rgba(232,39,43,0.2)', borderRadius: '2px', padding: '0.3rem 0.9rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}