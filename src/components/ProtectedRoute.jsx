import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoadingSpinner from './LoadingSpinner'

export default function ProtectedRoute() {
  const { user, isAdmin, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingSpinner label="Checking administrator access..." />
  if (!user) return <Navigate to="/admin/login" replace state={{ from: location }} />
  if (!isAdmin) return <Navigate to="/admin/login" replace />
  return <Outlet />
}
