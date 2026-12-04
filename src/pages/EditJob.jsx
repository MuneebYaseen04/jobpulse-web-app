import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import JobForm from '../components/JobForm'
import LoadingSpinner from '../components/LoadingSpinner'
import { getJobById, updateJob } from '../services/jobService'

export default function EditJob() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getJobById(id)
      .then((data) => { if (active) setJob(data) })
      .catch((err) => { if (active) setError(err.message || 'Could not find this job.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  async function handleSubmit(values, file, removeMedia) {
    setBusy(true)
    setError('')
    try {
      await updateJob(id, values, file, removeMedia)
      navigate('/admin/jobs', { replace: true })
    } catch (err) { setError(err.message || 'Could not update job.') }
    finally { setBusy(false) }
  }

  if (loading) return <LoadingSpinner label="Loading job..."/>
  if (!job) return <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{error || 'Job not found.'}</div>

  return <div className="space-y-5"><div><h2 className="text-2xl font-black text-slate-950">Edit job</h2><p className="mt-1 text-sm text-slate-500">Update the selected job posting.</p></div>{error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<JobForm key={job.id} initialValues={job} onSubmit={handleSubmit} submitLabel="Save changes" busy={busy}/></div>
}
