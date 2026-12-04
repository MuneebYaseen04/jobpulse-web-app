export default function StatCard({ title, value, icon: Icon, note }) {
  return (
    <article className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-3 text-3xl font-black tracking-tight text-slate-950">{value}</p><p className="mt-2 text-xs text-slate-400">{note}</p></div>
        <span className="rounded-xl bg-teal-50 p-3 text-teal-800"><Icon size={21}/></span>
      </div>
    </article>
  )
}
