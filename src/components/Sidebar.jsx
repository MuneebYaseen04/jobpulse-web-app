import {
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  { to: "/admin/jobs", label: "Manage Jobs", icon: BriefcaseBusiness },
  { to: "/admin/jobs/add", label: "Add New Job", icon: PlusCircle },
];

export default function Sidebar({ onLogout, open, onClose }) {
  return (
    <>
      {open && (
        <button
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between pb-9 pt-2">
          <div className="flex items-center gap-2 text-xl font-black">
            {" "}
            <img
              src="/logo.png"
              alt="JobPulse Logo"
              className="w-10 h-10 object-contain"
            />
            Job<span className="text-teal-700">Pulse</span>
          </div>
          <button className="rounded-lg p-2 lg:hidden" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.18em] text-slate-400">
          Workspace
        </p>
        <nav className="flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-50"}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-slate-100 pt-4">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
