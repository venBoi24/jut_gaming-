import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  checkAdminAccessForSession,
  hasCachedAdminAccess,
  recordAdminSessionStartedOnce,
  subscribeAdminAuthorization,
} from './admin'
import { useAuth } from './auth'

type AuthorizationStatus = 'checking' | 'authorized' | 'error' | 'denied'
type AuthorizationState = {
  sessionKey: string | null
  status: AuthorizationStatus
  error: string
  refreshWarning: string
}

type AdminAuthorizationContextValue = {
  status: AuthorizationStatus
  error: string
  refreshWarning: string
  retry: () => void
}

const AdminAuthorizationContext = createContext<AdminAuthorizationContextValue | null>(null)

export function AdminAuthorizationProvider({ children }: { children: ReactNode }) {
  const { user, session } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const sessionKey = useMemo(() => {
    if (!user || !session) return null
    return `${user.id}:${user.last_sign_in_at ?? session.user.created_at}`
  }, [session, user])
  const [state, setState] = useState<AuthorizationState>(() => ({
    sessionKey,
    status: sessionKey && hasCachedAdminAccess(sessionKey) ? 'authorized' : 'checking',
    error: '',
    refreshWarning: '',
  }))
  const requestSequence = useRef(0)
  const sessionKeyRef = useRef(sessionKey)
  sessionKeyRef.current = sessionKey

  const currentState: AuthorizationState = state.sessionKey === sessionKey
    ? state
    : { sessionKey, status: 'checking', error: '', refreshWarning: '' }

  const verify = useCallback(async (force = false, preserveAuthorized = false) => {
    if (!sessionKey) return
    const requestId = ++requestSequence.current
    const keepDashboardVisible = preserveAuthorized && currentState.status === 'authorized'
    if (!keepDashboardVisible) {
      setState({ sessionKey, status: 'checking', error: '', refreshWarning: '' })
    } else {
      setState((previous) => previous.sessionKey === sessionKey
        ? { ...previous, refreshWarning: '' }
        : previous)
    }

    try {
      const result = await checkAdminAccessForSession(sessionKey, force)
      if (requestId !== requestSequence.current) return
      if (result === 'authorized') {
        setState({ sessionKey, status: 'authorized', error: '', refreshWarning: '' })
        void recordAdminSessionStartedOnce(sessionKey).catch((error: unknown) => {
          console.error('Admin session audit event could not be recorded.', error)
        })
      } else if (result === 'expired') {
        setState({ sessionKey, status: 'denied', error: '', refreshWarning: '' })
        const returnTo = `${location.pathname}${location.search}`
        navigate(`/sign-in?returnTo=${encodeURIComponent(returnTo)}`, { replace: true })
      } else if (result === 'denied') {
        setState({ sessionKey, status: 'denied', error: '', refreshWarning: '' })
        navigate('/admin-access-denied', { replace: true })
      } else if (keepDashboardVisible) {
        setState((previous) => previous.sessionKey === sessionKey
          ? {
            ...previous,
            refreshWarning: 'Admin authorization could not be refreshed. The dashboard remains available based on this session’s existing verification; retry to check again.',
          }
          : previous)
      } else {
        setState({
          sessionKey,
          status: 'error',
          error: 'The Admin authorization service is unavailable. Retry when the service is reachable.',
          refreshWarning: '',
        })
      }
    } catch {
      if (requestId !== requestSequence.current) return
      if (keepDashboardVisible) {
        setState((previous) => previous.sessionKey === sessionKey
          ? {
            ...previous,
            refreshWarning: 'Admin authorization could not be refreshed. The dashboard remains available based on this session’s existing verification; retry to check again.',
          }
          : previous)
      } else {
        setState({
          sessionKey,
          status: 'error',
          error: 'The Admin authorization service is unavailable. Retry when the service is reachable.',
          refreshWarning: '',
        })
      }
    }
  }, [currentState.status, location.pathname, location.search, navigate, sessionKey])

  const verifyRef = useRef(verify)
  verifyRef.current = verify

  useEffect(() => {
    requestSequence.current += 1
    if (!sessionKey) return
    if (hasCachedAdminAccess(sessionKey)) {
      setState({ sessionKey, status: 'authorized', error: '', refreshWarning: '' })
      return
    }
    setState({ sessionKey, status: 'checking', error: '', refreshWarning: '' })
    void verify(false, false)
  }, [sessionKey])

  useEffect(() => subscribeAdminAuthorization((event) => {
    if (event === 'session-changed') {
      requestSequence.current += 1
      const activeSessionKey = sessionKeyRef.current
      if (activeSessionKey) {
        setState({ sessionKey: activeSessionKey, status: 'checking', error: '', refreshWarning: '' })
        window.setTimeout(() => { void verifyRef.current(true, false) }, 0)
      }
      return
    }

    requestSequence.current += 1
    const returnTo = `${location.pathname}${location.search}`
    if (event === 'session-expired') {
      navigate(`/sign-in?returnTo=${encodeURIComponent(returnTo)}`, { replace: true })
    } else {
      navigate('/admin-access-denied', { replace: true })
    }
  }), [location.pathname, location.search, navigate])

  useEffect(() => {
    if (!sessionKey || currentState.status !== 'authorized') return
    const revalidate = () => {
      if (document.visibilityState === 'visible') void verify(true, true)
    }
    window.addEventListener('focus', revalidate)
    document.addEventListener('visibilitychange', revalidate)
    const interval = window.setInterval(revalidate, 60_000)
    return () => {
      window.removeEventListener('focus', revalidate)
      document.removeEventListener('visibilitychange', revalidate)
      window.clearInterval(interval)
    }
  }, [currentState.status, sessionKey, verify])

  const value = useMemo<AdminAuthorizationContextValue>(() => ({
    status: currentState.status,
    error: currentState.error,
    refreshWarning: currentState.refreshWarning,
    retry: () => { void verify(true, false) },
  }), [currentState, verify])

  return <AdminAuthorizationContext.Provider value={value}>{children}</AdminAuthorizationContext.Provider>
}

export function useAdminAuthorization(): AdminAuthorizationContextValue | null {
  return useContext(AdminAuthorizationContext)
}
