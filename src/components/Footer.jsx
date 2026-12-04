import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="page-shell flex flex-col justify-between gap-5 py-9 sm:flex-row sm:items-center">
        <div>
          <Link to="/" className="flex items-center gap-2 text-lg font-black">
            <BriefcaseBusiness className="text-teal-700" /> JobPulse
          </Link>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            A centralized place to discover job and internship opportunities.
          </p>
        </div>
        <div className="flex gap-5 text-sm text-slate-500">
          <Link to="/" className="hover:text-teal-700">
            Home
          </Link>
          <Link to="/admin/login" className="hover:text-teal-700">
            Admin Login
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} JobPulse. All rights reserved.
      </div>
    </footer>
  );
}
