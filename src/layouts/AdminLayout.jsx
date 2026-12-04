import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import DashboardHeader from '../components/DashboardHeader'
import { signOut } from '../services/authService'
import { useAuth } from '../hooks/useAuth'

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (error) {
      alert(error.message || 'Could not log out.')
    }
  }

  return (
    <div className="admin-shell bg-slate-50">
      <Sidebar onLogout={handleLogout} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-h-screen lg:pl-64">
        <DashboardHeader email={user?.email} onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-7xl p-5 sm:p-8"><Outlet/></main>
      </div>
    </div>
  )
}
