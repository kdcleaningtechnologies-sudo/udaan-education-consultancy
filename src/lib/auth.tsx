import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { canUsePreviewAdmin } from '@/lib/data/api'
import { supabase } from '@/lib/supabase'
import type { Profile, StaffRole } from '@/types'

const PREVIEW_KEY = 'udaan-preview-admin'
const staffRoles: StaffRole[] = ['admin', 'counsellor', 'viewer']

type AuthContextValue = {
  loading: boolean
  profile: Profile | null
  signIn: (email: string, password: string) => Promise<string | null>
  enterPreview: () => void
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

const previewProfile: Profile = {
  id: 'preview-admin',
  fullName: 'Preview Admin',
  email: 'preview@local',
  role: 'admin',
  isActive: true,
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    if (!supabase) {
      if (canUsePreviewAdmin() && sessionStorage.getItem(PREVIEW_KEY) === '1') setProfile(previewProfile)
      setLoading(false)
      return
    }

    let active = true
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return
      if (data.session?.user) await hydrate(data.session.user.id, data.session.user.email ?? '')
      if (active) setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setProfile(null)
        setLoading(false)
        return
      }
      void hydrate(session.user.id, session.user.email ?? '')
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  async function hydrate(userId: string, email: string) {
    if (!supabase) return
    const { data } = await supabase.from('profiles').select('id, full_name, email, role, is_active').eq('id', userId).maybeSingle()
    if (!data || !data.is_active || !staffRoles.includes(data.role)) {
      setProfile(null)
      setLoading(false)
      return
    }
    setProfile({
      id: data.id,
      fullName: data.full_name || 'Staff member',
      email: data.email || email,
      role: data.role,
      isActive: data.is_active,
    })
    setLoading(false)
  }

  async function signIn(email: string, password: string) {
    if (!supabase) return 'Add your Supabase URL and anon key before signing in.'
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user) {
      setLoading(false)
      return error?.message ?? 'Unable to sign in.'
    }
    const { data: row } = await supabase.from('profiles').select('id, full_name, email, role, is_active').eq('id', data.user.id).maybeSingle()
    if (!row || !row.is_active || !staffRoles.includes(row.role)) {
      await supabase.auth.signOut()
      setProfile(null)
      setLoading(false)
      return 'This account does not have dashboard access.'
    }
    setProfile({
      id: row.id,
      fullName: row.full_name || 'Staff member',
      email: row.email || email,
      role: row.role,
      isActive: row.is_active,
    })
    setLoading(false)
    return null
  }

  function enterPreview() {
    if (!canUsePreviewAdmin()) return
    sessionStorage.setItem(PREVIEW_KEY, '1')
    setProfile(previewProfile)
  }

  async function signOut() {
    sessionStorage.removeItem(PREVIEW_KEY)
    if (supabase) await supabase.auth.signOut()
    setProfile(null)
  }

  const value = useMemo(() => ({ loading, profile, signIn, enterPreview, signOut }), [loading, profile])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
