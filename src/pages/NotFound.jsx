import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center">
      <div>
        <p className="text-sm font-bold text-teal-700">404 ERROR</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">
          Page not found
        </h1>
        <p className="mt-3 text-slate-500">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="btn-primary mt-7">
          Back to JobPulse
        </Link>
      </div>
    </main>
  );
}
