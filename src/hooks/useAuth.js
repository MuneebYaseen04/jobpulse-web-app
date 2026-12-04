import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { checkAdmin } from '../services/authService'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function loadSession(session) {
      if (!active) return
      const currentUser = session?.user ?? null
      setUser(currentUser)

      if (!currentUser) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      setLoading(true)
      const authorized = await checkAdmin(currentUser.id)
      if (active) {
        setIsAdmin(authorized)
        setLoading(false)
      }
    }

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (error) console.error(error.message)
        return loadSession(data?.session ?? null)
      })
      .catch((error) => {
        console.error(error)
        if (active) setLoading(false)
      })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      // Defer the async authorization lookup to avoid doing Supabase queries
      // inside the auth event callback.
      Promise.resolve().then(() => loadSession(session))
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  return { user, isAdmin, loading }
}
