import {
  BriefcaseBusiness,
  Download,
  LockKeyhole,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const apkUrl = import.meta.env.VITE_ANDROID_APK_URL;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="page-shell flex h-18 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900"
        >
          <img
            src="/logo.png"
            alt="JobPulse Logo"
            className="w-10 h-10 object-contain"
          />
          Job<span className="text-teal-700">Pulse</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <a href="/#about" className="hover:text-teal-700">
            About
          </a>
          <a href="/#features" className="hover:text-teal-700">
            Features
          </a>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-2 hover:text-teal-700"
          >
            <LockKeyhole size={16} /> Admin Login
          </Link>
          <a
            className="btn-primary"
            href={apkUrl || "#download"}
            onClick={
              !apkUrl
                ? (e) => {
                    e.preventDefault();
                    document
                      .querySelector("#download")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                : undefined
            }
          >
            <Download size={16} /> Download App
          </a>
        </nav>
        <button
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="page-shell flex flex-col gap-4 pb-5 text-sm font-semibold md:hidden">
          <a href="/#about" onClick={() => setOpen(false)}>
            About
          </a>
          <a href="/#features" onClick={() => setOpen(false)}>
            Features
          </a>
          <Link to="/admin/login" onClick={() => setOpen(false)}>
            Admin Login
          </Link>
          <a href={apkUrl || "#download"} onClick={() => setOpen(false)}>
            Download App
          </a>
        </nav>
      )}
    </header>
  );
}
