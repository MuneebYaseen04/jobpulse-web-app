import { BriefcaseBusiness, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { signInAdmin } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) return <LoadingSpinner label="Loading..." />;
  if (user && isAdmin) return <Navigate to="/admin/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signInAdmin(email.trim(), password);
      navigate(location.state?.from?.pathname || "/admin/dashboard", {
        replace: true,
      });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please check your details.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-50 via-white to-emerald-50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-teal-900/5 sm:p-9">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xl font-black"
        >
          <span className="rounded-xl bg-teal-700 p-2 text-white">
            <BriefcaseBusiness size={20} />
          </span>
          Job<span className="text-teal-700">Hub</span>
        </Link>
        <div className="mt-9">
          <span className="inline-flex rounded-xl bg-teal-50 p-3 text-teal-800">
            <LockKeyhole />
          </span>
          <h1 className="mt-4 text-2xl font-black text-slate-950">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to manage JobPulse job postings.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              className="field"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <div className="relative">
              <input
                className="field pr-12"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
            >
              {error}
            </p>
          )}
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Signing in..." : "Sign in to dashboard"}
          </button>
        </form>
        <Link
          to="/"
          className="mt-6 block text-center text-sm font-semibold text-slate-500 hover:text-teal-700"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}
