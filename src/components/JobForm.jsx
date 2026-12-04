import { ImagePlus, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function JobForm({ initialValues, onSubmit, submitLabel = 'Publish Job', busy = false }) {
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [type, setType] = useState(initialValues?.type ?? 'Job')
  const [file, setFile] = useState(null)
  const [removeMedia, setRemoveMedia] = useState(false)
  const [preview, setPreview] = useState(initialValues?.media_url ?? '')

  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function handleFileChange(event) {
    const selected = event.target.files?.[0]
    if (selected) {
      setFile(selected)
      setRemoveMedia(false)
    }
  }

  function handleRemoveImage() {
    setFile(null)
    setPreview('')
    setRemoveMedia(true)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await onSubmit({ title, description, type }, file, removeMedia)
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-3xl space-y-6 p-5 sm:p-7">
      <div><label className="mb-2 block text-sm font-semibold text-slate-700">Job title *</label><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Frontend Developer" required maxLength={160}/></div>
      <div><label className="mb-2 block text-sm font-semibold text-slate-700">Job description *</label><textarea className="field min-h-52 resize-y" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write the complete job description..." required maxLength={20000}/><p className="mt-1 text-xs text-slate-400">Include requirements, responsibilities, location, and contact/application details if provided by the employer.</p></div>
      <div><label className="mb-2 block text-sm font-semibold text-slate-700">Job type *</label><select className="field" value={type} onChange={(e) => setType(e.target.value)}><option value="Job">Job</option><option value="Internship">Internship</option></select></div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">Optional image</label>
        {preview ? <div className="relative inline-block"><img src={preview} alt="Selected job attachment preview" className="max-h-56 max-w-full rounded-xl border border-slate-200 object-contain"/><button type="button" onClick={handleRemoveImage} className="absolute -right-2 -top-2 rounded-full bg-white p-2 text-rose-600 shadow"><X size={16}/></button></div> : <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-9 text-center hover:border-teal-400"><ImagePlus className="text-teal-700"/><span className="mt-2 text-sm font-semibold text-slate-700">Choose an image</span><span className="mt-1 text-xs text-slate-400">JPG, PNG, WEBP or GIF · maximum 5 MB</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={handleFileChange}/></label>}
        {preview && <label className="mt-3 block cursor-pointer text-sm font-semibold text-teal-800">Choose a different image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="ml-2 max-w-full text-xs" onChange={handleFileChange}/></label>}
      </div>
      <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5"><button className="btn-primary" disabled={busy}>{busy ? 'Saving...' : submitLabel}</button></div>
    </form>
  )
}
