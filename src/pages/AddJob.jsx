import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobForm from '../components/JobForm'
import { createJob } from '../services/jobService'

export default function AddJob() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(values, file) {
    setBusy(true)
    setError('')
    try {
      await createJob(values, file)
      navigate('/admin/jobs', { replace: true, state: { message: 'Job published successfully.' } })
    } catch (err) { setError(err.message || 'Could not publish job.') }
    finally { setBusy(false) }
  }

  return <div className="space-y-5"><div><h2 className="text-2xl font-black text-slate-950">Add a new job</h2><p className="mt-1 text-sm text-slate-500">Complete the details below. The posting will be published immediately.</p></div>{error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<JobForm onSubmit={handleSubmit} busy={busy}/></div>
}
