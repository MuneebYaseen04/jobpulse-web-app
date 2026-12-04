import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit2, Plus, Search, Trash2 } from "lucide-react";
import JobCard from "../components/JobCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ConfirmDialog from "../components/ConfirmDialog";
import { deleteJob, getJobs } from "../services/jobService";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setJobs(await getJobs({ search, type }));
    } catch (err) {
      setError(err.message || "Could not load jobs.");
    } finally {
      setLoading(false);
    }
  }, [search, type]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  async function handleDelete() {
    if (!selected) return;
    setDeleting(true);
    try {
      await deleteJob(selected.id);
      setSelected(null);
      await loadJobs();
    } catch (err) {
      setError(err.message || "Could not delete job.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-slate-950">Manage jobs</h2>
          <p className="mt-1 text-sm text-slate-500">
            View, search, edit, and remove published postings.
          </p>
        </div>
        <Link to="/admin/jobs/add" className="btn-primary">
          <Plus size={17} /> Add job
        </Link>
      </div>
      <div className="card flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            className="field pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title..."
          />
        </div>
        <select
          className="field sm:max-w-52"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>All</option>
          <option>Job</option>
          <option>Internship</option>
        </select>
      </div>
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
        >
          {error}
        </p>
      )}
      {loading ? (
        <LoadingSpinner label="Loading job postings..." />
      ) : jobs.length ? (
        <div className="space-y-3">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              actions={
                <>
                  <Link
                    to={`/admin/jobs/edit/${job.id}`}
                    className="btn-secondary"
                  >
                    <Edit2 size={15} /> Edit
                  </Link>
                  <button
                    className="btn-danger"
                    onClick={() => setSelected(job)}
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </>
              }
            />
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <h3 className="font-bold text-slate-900">No postings found</h3>
          <p className="mt-2 text-sm text-slate-500">
            Try another search or add a new job posting.
          </p>
        </div>
      )}
      <ConfirmDialog
        open={Boolean(selected)}
        title="Delete this posting?"
        message={`"${selected?.title}" will be removed from JobPulse. This action cannot be undone.`}
        onCancel={() => setSelected(null)}
        onConfirm={handleDelete}
        busy={deleting}
      />
    </div>
  );
}
