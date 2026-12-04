import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/admin/dashboard': 'Dashboard',
  '/admin/jobs': 'Manage Jobs',
  '/admin/jobs/add': 'Add New Job',
}

export default function DashboardHeader({ email, onMenu }) {
  const location = useLocation()
  const title = location.pathname.startsWith('/admin/jobs/edit') ? 'Edit Job' : titles[location.pathname] || 'Admin Portal'
  return (
    <header className="sticky top-0 z-20 flex h-18 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu/></button>
        <h1 className="text-lg font-bold text-slate-900">{title}</h1>
      </div>
      <div className="hidden text-right sm:block"><p className="text-xs text-slate-400">Signed in as</p><p className="max-w-56 truncate text-sm font-semibold text-slate-700">{email}</p></div>
    </header>
  )
}
