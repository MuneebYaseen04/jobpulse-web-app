import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  PlusCircle,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import JobCard from "../components/JobCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { getJobCounts, getJobs } from "../services/jobService";
import { formatDate } from "../utils/formatDate";

export default function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [stats, jobs] = await Promise.all([getJobCounts(), getJobs()]);
        setCounts(stats);
        setRecent(jobs.slice(0, 5));
      } catch (err) {
        setError(err.message || "Could not load dashboard data.");
      }
    }
    load();
  }, []);

  if (!counts && !error) return <LoadingSpinner label="Loading dashboard..." />;
  if (error)
    return (
      <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
        {error}
      </div>
    );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-950">
            Welcome to JobPulse
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Here is an overview of your job postings.
          </p>
        </div>
        <Link to="/admin/jobs/add" className="btn-primary">
          <PlusCircle size={17} /> Add new job
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total posts"
          value={counts.total}
          icon={BriefcaseBusiness}
          note="All published postings"
        />
        <StatCard
          title="Jobs"
          value={counts.jobs}
          icon={TrendingUp}
          note="Job opportunities"
        />
        <StatCard
          title="Internships"
          value={counts.internships}
          icon={CalendarDays}
          note="Internship opportunities"
        />
        <StatCard
          title="Latest post"
          value={counts.latest ? formatDate(counts.latest) : "—"}
          icon={CalendarDays}
          note="Most recent posting date"
        />
      </div>
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Recent postings</h3>
          <Link
            to="/admin/jobs"
            className="text-sm font-bold text-teal-800 hover:underline"
          >
            View all
          </Link>
        </div>
        {recent.length ? (
          recent.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <div className="card p-10 text-center text-sm text-slate-500">
            No jobs published yet. Add your first posting to get started.
          </div>
        )}
      </section>
    </div>
  );
}
