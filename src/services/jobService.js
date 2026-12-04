import { supabase } from '../lib/supabase'
import { deleteJobImage, uploadJobImage } from './storageService'

export async function getJobs({ search = '', type = 'All' } = {}) {
  let query = supabase.from('jobs').select('*').order('created_at', { ascending: false })
  if (type !== 'All') query = query.eq('type', type)
  if (search.trim()) query = query.ilike('title', `%${search.trim()}%`)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getJobById(id) {
  const { data, error } = await supabase.from('jobs').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function getJobCounts() {
  const { data, error } = await supabase.from('jobs').select('type, created_at').order('created_at', { ascending: false })
  if (error) throw error
  const jobs = data ?? []
  return {
    total: jobs.length,
    jobs: jobs.filter((item) => item.type === 'Job').length,
    internships: jobs.filter((item) => item.type === 'Internship').length,
    latest: jobs[0]?.created_at ?? null,
  }
}

export async function createJob(values, file) {
  let uploaded = null
  try {
    if (file) uploaded = await uploadJobImage(file)
    const { data, error } = await supabase
      .from('jobs')
      .insert({
        title: values.title.trim(),
        description: values.description.trim(),
        type: values.type,
        media_url: uploaded?.media_url ?? null,
        media_path: uploaded?.media_path ?? null,
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    if (uploaded?.media_path) {
      try { await deleteJobImage(uploaded.media_path) } catch (cleanupError) {
        console.error('Could not clean up uploaded image:', cleanupError)
      }
    }
    throw error
  }
}

export async function updateJob(id, values, file, removeExistingMedia = false) {
  const existing = await getJobById(id)
  let uploaded = null

  if (file) uploaded = await uploadJobImage(file)

  const nextMedia = uploaded
    ? uploaded
    : removeExistingMedia
      ? { media_url: null, media_path: null }
      : { media_url: existing.media_url, media_path: existing.media_path }

  const { data, error } = await supabase
    .from('jobs')
    .update({
      title: values.title.trim(),
      description: values.description.trim(),
      type: values.type,
      media_url: nextMedia.media_url,
      media_path: nextMedia.media_path,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    if (uploaded?.media_path) {
      try { await deleteJobImage(uploaded.media_path) } catch (cleanupError) {
        console.error('Could not clean up new image:', cleanupError)
      }
    }
    throw error
  }

  if ((uploaded || removeExistingMedia) && existing.media_path) {
    try { await deleteJobImage(existing.media_path) } catch (cleanupError) {
      console.error('Job updated, but old image cleanup failed:', cleanupError)
    }
  }
  return data
}

export async function deleteJob(id) {
  const existing = await getJobById(id)
  const { error } = await supabase.from('jobs').delete().eq('id', id)
  if (error) throw error

  if (existing.media_path) {
    try { await deleteJobImage(existing.media_path) } catch (cleanupError) {
      console.error('Job deleted, but media cleanup failed:', cleanupError)
    }
  }
}
