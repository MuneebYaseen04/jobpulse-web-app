import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({ open, title = 'Are you sure?', message, onCancel, onConfirm, busy = false }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between"><span className="rounded-xl bg-rose-50 p-3 text-rose-600"><AlertTriangle/></span><button onClick={onCancel} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18}/></button></div>
        <h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">{message}</p>
        <div className="mt-6 flex justify-end gap-2"><button className="btn-secondary" onClick={onCancel} disabled={busy}>Cancel</button><button className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50" onClick={onConfirm} disabled={busy}>{busy ? 'Deleting...' : 'Delete'}</button></div>
      </div>
    </div>
  )
}
