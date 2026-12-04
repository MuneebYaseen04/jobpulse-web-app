import { CalendarDays, Image as ImageIcon } from 'lucide-react'
import { formatDate } from '../utils/formatDate'

export default function JobCard({ job, actions }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
      {job.media_url ? <img src={job.media_url} alt="" className="h-20 w-24 rounded-xl object-cover" /> : <div className="flex h-20 w-24 items-center justify-center rounded-xl bg-slate-50 text-slate-300"><ImageIcon size={25}/></div>}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-slate-900">{job.title}</h3><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${job.type === 'Internship' ? 'bg-violet-50 text-violet-700' : 'bg-teal-50 text-teal-800'}`}>{job.type}</span></div>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{job.description}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400"><CalendarDays size={13}/>{formatDate(job.created_at)}</p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </article>
  )
}
