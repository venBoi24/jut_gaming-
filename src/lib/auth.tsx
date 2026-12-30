import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { clearAdminAuthorizationCache, invalidateAdminAuthorization } from './admin'
import { signOutLocally } from './local-sign-out'
import { supabase } from './supabase'

type AuthContextValue = {
  session: Session | null
  user: User | null
  loading: boolean
  passwordRecoveryActive: boolean
  markPasswordRecovery: () => void
  clearPasswordRecovery: () => void
  signOut: () => Promise<void>
}
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [passwordRecoveryActive, setPasswordRecoveryActive] = useState(false)
  const markPasswordRecovery = useCallback(() => setPasswordRecoveryActive(true), [])
  const clearPasswordRecovery = useCallback(() => setPasswordRecoveryActive(false), [])
  const signOut = useCallback(() => signOutLocally(supabase.auth), [])
  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => console.error('Supabase session could not be loaded.'))
      .finally(() => setLoading(false))
    const { data: listener } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next)
      if (event === 'PASSWORD_RECOVERY') setPasswordRecoveryActive(true)
      if (event === 'SIGNED_OUT') {
        setPasswordRecoveryActive(false)
        clearAdminAuthorizationCache()
      }
      if (event === 'SIGNED_IN') {
        clearAdminAuthorizationCache()
        invalidateAdminAuthorization('session-changed')
      }
      if (event === 'USER_UPDATED') {
        invalidateAdminAuthorization('session-changed')
      }
    })
    // A page restored by Back/Forward still holds its old in-memory session.
    const revalidate = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      void supabase.auth.getSession().then(({ data }) => setSession(data.session))
    }
    window.addEventListener('pageshow', revalidate)
    return () => {
      window.removeEventListener('pageshow', revalidate)
      listener.subscription.unsubscribe()
    }
  }, [])
  return <AuthContext.Provider value={{
    session,
    user: session?.user ?? null,
    loading,
    passwordRecoveryActive,
    markPasswordRecovery,
    clearPasswordRecovery,
    signOut,
  }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
