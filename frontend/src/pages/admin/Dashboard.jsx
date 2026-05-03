import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../components/AdminSidebar'

export default function Dashboard() {
  return (
    <div className="av-admin-wrap">
      <AdminSidebar />
      <div className="av-admin-content">
        <Outlet />
      </div>
    </div>
  )
}