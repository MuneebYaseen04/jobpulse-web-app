import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import AddJob from './pages/AddJob'
import EditJob from './pages/EditJob'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './layouts/AdminLayout'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/admin/login" element={<AdminLogin/>}/>
      <Route element={<ProtectedRoute/>}>
        <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="jobs" element={<Jobs/>}/>
          <Route path="jobs/add" element={<AddJob/>}/>
          <Route path="jobs/edit/:id" element={<EditJob/>}/>
        </Route>
      </Route>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
  )
}
