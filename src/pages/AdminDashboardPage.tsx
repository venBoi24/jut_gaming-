import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  ChevronDown,
  LogOut,
  ScrollText,
  Settings2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { ActivityLogs } from '../components/admin/ActivityLogs'
import { UserManagement } from '../components/admin/UserManagement'
import { WebsiteAnalytics } from '../components/admin/WebsiteAnalytics'
import { adminRequest } from '../lib/admin'
import { useAdminAuthorization } from '../lib/admin-auth'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'

type Section = 'users' | 'analytics' | 'activity'
const adminEmailChangeRedirectUrl = 'https://jutgaming.vercel.app/auth/callback'
const sections: { id: Section; label: string; icon: typeof Users }[] = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'analytics', label: 'Website Analytics', icon: BarChart3 },
  { id: 'activity', label: 'Activity Logs', icon: ScrollText },
]

export function AdminDashboardPage({ preview = false }: { preview?: boolean }) {
  const { user, session } = useAuth()
  const authorization = useAdminAuthorization()
  const location = useLocation()
  const navigate = useNavigate()
  const previewMode = preview
    && import.meta.env.DEV
    && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  const activeSection = useMemo<Section>(() => {
    const segment = location.pathname.split('/').filter(Boolean)[1]
    return segment === 'analytics' || segment === 'activity' ? segment : 'users'
  }, [location.pathname])

  useEffect(() => {
    if (location.pathname === '/admin' || location.pathname === '/admin/' || location.pathname === '/admin-preview' || location.pathname === '/admin-preview/') {
      navigate(previewMode ? '/admin-preview/users' : '/admin/users', { replace: true })
    }
  }, [location.pathname, navigate, previewMode])

  useEffect(() => {
    const previous = document.querySelector('meta[name="robots"]')
    const meta = previous ?? document.createElement('meta')
    const previousContent = meta.getAttribute('content')
    meta.setAttribute('name', 'robots')
    meta.setAttribute('content', 'noindex, nofollow, noarchive')
    if (!previous) document.head.append(meta)
    return () => {
      if (previousContent === null) meta.remove()
      else meta.setAttribute('content', previousContent)
    }
  }, [])

  async function signOut() {
    if (previewMode) {
      navigate('/', { replace: true })
      return
    }
    setAccountMenuOpen(false)
    setLogoutError('')
    try {
      await adminRequest<{ success: boolean }>({ action: 'session-ended' })
    } catch (error) {
      console.error('Admin logout completed without an audit event.', error)
    }
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        setLogoutError('Your sign-out could not be confirmed. Try again before leaving this device.')
        return
      }
    } catch {
      setLogoutError('Your sign-out could not be confirmed. Try again before leaving this device.')
      return
    }
    navigate('/', { replace: true })
  }

  if (!previewMode && !user) {
    return <AdminMessage title="Sign in required" detail="Sign in through the standard JUT GAMING login page. Admin access will be verified by the server." action={<Link className="mt-6 inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[.12em]" to="/sign-in?returnTo=%2Fadmin%2Fusers">Continue to sign in</Link>} />
  }

  if (!previewMode && authorization?.status === 'checking') {
    return <main className="min-h-screen bg-[#0b0c10] px-5 py-8 text-white sm:px-8" role="status" aria-live="polite">
      <p className="flex items-center gap-2 text-xs text-white/45"><span className="h-2 w-2 animate-pulse rounded-full bg-brand" /> Securing your Admin workspace…</p>
      <div className="mt-7 h-10 max-w-sm animate-pulse rounded-xl bg-white/[.04]" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <span className="h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02]" />
        <span className="hidden h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02] sm:block" />
        <span className="hidden h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02] lg:block" />
      </div>
    </main>
  }

  if (!previewMode && authorization?.status === 'error') {
    return <AdminMessage
      title="Admin authorization unavailable"
      detail={authorization.error}
      action={<button type="button" onClick={authorization.retry} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-xs font-bold uppercase tracking-[.12em] hover:border-white/40">Retry authorization</button>}
    />
  }

  if (!previewMode && authorization?.status !== 'authorized') {
    return (
      <AdminMessage
        title="Admin access is not available"
        detail="This account is not authorized for the Admin Dashboard."
        action={<Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-xs font-bold uppercase tracking-[.12em] hover:border-white/40">Return to JUT GAMING</Link>}
      />
    )
  }

  const activeTitle = sections.find((section) => section.id === activeSection)?.label ?? 'User Management'

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_82%_0%,rgba(238,62,55,.09),transparent_35%)]" />
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[260px] border-r border-white/[.08] bg-[#101116]/95 px-5 py-6 backdrop-blur-xl lg:flex lg:flex-col">
        <Link to={previewMode ? '/admin-preview/users' : '/admin/users'} className="flex items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand" aria-label="JUT Gaming Admin home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-black">J</span>
          <span>
            <span className="block text-sm font-black tracking-[.12em]">JUT GAMING</span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[.2em] text-white/40">Admin console</span>
          </span>
        </Link>
        <p className="mb-3 mt-12 px-3 text-[9px] font-black uppercase tracking-[.2em] text-white/30">Workspace</p>
        <nav aria-label="Admin sections" className="grid gap-1.5">
          {sections.map(({ id, label, icon: Icon }) => {
            const selected = activeSection === id
            return <Link
              key={id}
              to={`${previewMode ? '/admin-preview' : '/admin'}/${id}`}
              aria-current={selected ? 'page' : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition ${selected ? 'border border-brand/20 bg-brand/[.09] font-semibold text-white' : 'text-white/50 hover:bg-white/[.04] hover:text-white/85'}`}
            >
              <Icon size={17} className={selected ? 'text-brand' : 'text-white/40'} aria-hidden="true" />
              {label}
            </Link>
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/[.08] bg-white/[.025] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/75"><ShieldCheck size={15} className="text-brand" /> Server-verified access</div>
          <p className="mt-2 text-[10px] leading-5 text-white/35">Admin actions are authorized by Supabase Edge Functions. The client holds no privileged key.</p>
        </div>
      </aside>

      <div className="relative min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-10 flex min-h-[72px] items-center justify-between border-b border-white/[.08] bg-[#0b0c10]/85 px-4 backdrop-blur-xl sm:px-7">
          <div className="lg:hidden">
            <p className="text-xs font-black tracking-[.12em]">JUT GAMING</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[.18em] text-white/35">Admin console</p>
          </div>
          <h1 className="hidden text-sm font-semibold text-white/60 lg:block">{activeTitle}</h1>
          {previewMode && <span className="mr-3 rounded-full border border-amber-200/20 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-100">Local preview</span>}
          <div className="relative ml-auto">
            <button type="button" aria-haspopup="menu" aria-expanded={accountMenuOpen} onClick={() => setAccountMenuOpen((value) => !value)} className="flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[.025] px-3 text-xs text-white/75 hover:border-white/25">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/20 font-bold text-brand">{(user?.email ?? (previewMode ? 'P' : 'A')).slice(0, 1).toUpperCase()}</span>
              <span className="hidden max-w-[180px] truncate sm:inline">{user?.email ?? (previewMode ? 'Synthetic preview' : 'Account')}</span>
              <ChevronDown size={14} className="text-white/40" aria-hidden="true" />
            </button>
            {accountMenuOpen && <div role="menu" className="absolute right-0 top-12 z-30 w-64 rounded-2xl border border-white/10 bg-[#17181f] p-2 shadow-2xl">
              <div className="border-b border-white/[.08] px-3 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wider text-white/35">Signed in as</p>
                <p className="mt-1 break-all text-xs text-white/75">{user?.email ?? 'Synthetic preview data only'}</p>
              </div>
              {!previewMode && <button type="button" role="menuitem" className="mt-1 flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm text-white/70 hover:bg-white/[.05] hover:text-white" onClick={() => { setSettingsOpen(true); setAccountMenuOpen(false) }}>
                <Settings2 size={15} /> Account settings
              </button>}
              <button type="button" role="menuitem" className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm text-red-200/80 hover:bg-red-400/[.06]" onClick={() => void signOut()}>
                <LogOut size={15} /> {previewMode ? 'Exit preview' : 'Sign out'}
              </button>
            </div>}
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 pb-28 pt-6 sm:px-7 sm:pt-8 lg:px-9 lg:pb-10">
          {logoutError && <p role="alert" className="mb-5 rounded-xl border border-red-400/25 bg-red-400/[.05] p-3 text-sm text-red-200">{logoutError}</p>}
          {authorization?.refreshWarning && <p role="status" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/20 bg-amber-200/[.04] p-3 text-sm text-amber-100">{authorization.refreshWarning}<button type="button" onClick={authorization.retry} className="min-h-9 rounded-full border border-amber-100/20 px-3 text-xs font-bold uppercase tracking-[.1em] hover:bg-amber-100/[.06]">Retry</button></p>}
          {previewMode && <p className="mb-5 rounded-xl border border-amber-200/20 bg-amber-200/[.04] p-3 text-xs leading-5 text-amber-100/80">LOCAL DEVELOPMENT PREVIEW — synthetic data only. Supabase Admin operations are not available in this mode.</p>}
          {activeSection === 'users' && <UserManagement preview={previewMode} />}
          {activeSection === 'analytics' && <WebsiteAnalytics preview={previewMode} />}
          {activeSection === 'activity' && <ActivityLogs preview={previewMode} />}
        </main>

        <nav aria-label="Admin sections" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-white/10 bg-[#101116]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl lg:hidden">
          {sections.map(({ id, label, icon: Icon }) => {
            const selected = activeSection === id
            return <Link
              key={id}
              to={`${previewMode ? '/admin-preview' : '/admin'}/${id}`}
              aria-current={selected ? 'page' : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[9px] font-bold uppercase tracking-[.06em] ${selected ? 'text-white' : 'text-white/40'}`}
            >
              <Icon size={17} className={selected ? 'text-brand' : ''} aria-hidden="true" />
              {label}
            </Link>
          })}
        </nav>
      </div>

      {settingsOpen && !previewMode && user && <AccountSettingsDialog
        userId={user.id}
        email={user.email ?? ''}
        emailVerified={Boolean(user.email_confirmed_at)}
        expiresAt={session?.expires_at ?? null}
        onClose={() => setSettingsOpen(false)}
      />}
    </div>
  )
}

function AdminGate({ title, children }: { title: string; children: ReactNode }) {
  return <main className="grid min-h-screen place-items-center bg-[#0b0c10] px-4 py-10 text-white">
    <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#15151e]/90 p-6 shadow-2xl sm:p-9">
      <a href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[.14em] text-white/70"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm text-white">J</span> JUT GAMING</a>
      <p className="mt-8 text-[9px] font-bold uppercase tracking-[.22em] text-brand">Restricted workspace</p>
      <h1 className="display-type mt-2 text-4xl uppercase">{title}</h1>
      {children}
    </section>
  </main>
}

function AdminMessage({
  title,
  detail,
  action,
}: {
  title: string
  detail: string
  action?: ReactNode
}) {
  return <AdminGate title={title}>
    <p className="mt-4 text-sm leading-6 text-white/55">{detail}</p>
    {action}
  </AdminGate>
}

function AccountSettingsDialog({
  userId,
  email,
  emailVerified,
  expiresAt,
  onClose,
}: {
  userId: string
  email: string
  emailVerified: boolean
  expiresAt: number | null
  onClose: () => void
}) {
  const [currentEmail, setCurrentEmail] = useState(email)
  const [currentEmailVerified, setCurrentEmailVerified] = useState(emailVerified)
  const [pendingEmail, setPendingEmail] = useState('')
  const [identityLoading, setIdentityLoading] = useState(true)
  const [identityError, setIdentityError] = useState('')
  const [emailFormOpen, setEmailFormOpen] = useState(false)
  const [newEmail, setNewEmail] = useState('')
  const [confirmEmail, setConfirmEmail] = useState('')
  const [emailSubmitting, setEmailSubmitting] = useState(false)
  const [emailMessage, setEmailMessage] = useState('')
  const [emailError, setEmailError] = useState('')
  const [resetLoading, setResetLoading] = useState(false)
  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')
  const emailRequestInFlight = useRef(false)
  const resetRequestInFlight = useRef(false)
  const expiry = expiresAt ? new Date(expiresAt * 1000).toLocaleString() : 'Not available'

  useEffect(() => {
    void refreshEmailStatus()
  }, [userId])

  async function refreshEmailStatus(refreshSession = false) {
    setIdentityLoading(true)
    setIdentityError('')
    try {
      if (refreshSession) {
        const { error: refreshError } = await supabase.auth.refreshSession()
        if (refreshError) throw new Error('The authenticated session could not be refreshed.')
      }
      const { data, error: userError } = await supabase.auth.getUser()
      if (userError || !data.user || data.user.id !== userId) {
        throw new Error('The authenticated Admin identity could not be verified.')
      }
      const previousEmail = currentEmail
      const verifiedEmail = data.user.email ?? ''
      const refreshedPendingEmail = data.user.new_email ?? ''
      setCurrentEmail(verifiedEmail)
      setCurrentEmailVerified(Boolean(data.user.email_confirmed_at))
      setPendingEmail(refreshedPendingEmail)
      if (refreshSession && verifiedEmail !== previousEmail && !refreshedPendingEmail) {
        setEmailMessage('Email change confirmed. The new Auth email is now active.')
      } else if (refreshSession && refreshedPendingEmail) {
        setEmailMessage('Email change is still pending confirmation at both addresses.')
      }
      return true
    } catch (refreshError) {
      setIdentityError(refreshError instanceof Error
        ? refreshError.message
        : 'Unable to refresh the Admin email status.')
      return false
    } finally {
      setIdentityLoading(false)
    }
  }

  async function submitEmailChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (emailRequestInFlight.current) return
    setEmailError('')
    setEmailMessage('')
    const targetEmail = newEmail.trim()
    const confirmationEmail = confirmEmail.trim()
    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailFormat.test(targetEmail)) {
      setEmailError('Enter a valid email address.')
      return
    }
    if (targetEmail.toLocaleLowerCase() === currentEmail.toLocaleLowerCase()) {
      setEmailError('The new email address must differ from the current verified email.')
      return
    }
    if (targetEmail.toLocaleLowerCase() !== confirmationEmail.toLocaleLowerCase()) {
      setEmailError('The email addresses do not match.')
      return
    }

    emailRequestInFlight.current = true
    setEmailSubmitting(true)
    try {
      const { data: authData, error: authError } = await supabase.auth.getUser()
      const authenticatedUser = authData.user
      if (
        authError
        || !authenticatedUser
        || authenticatedUser.id !== userId
        || authenticatedUser.email !== currentEmail
        || !authenticatedUser.email_confirmed_at
      ) {
        throw new Error('The verified Admin session could not be confirmed. Refresh account status and try again.')
      }
      const { data, error: updateError } = await supabase.auth.updateUser(
        { email: targetEmail },
        { emailRedirectTo: adminEmailChangeRedirectUrl },
      )
      if (updateError) {
        if (/already registered|already exists|already in use|duplicate/i.test(updateError.message)) {
          throw new Error('That email address is already associated with another account.')
        }
        throw new Error('Supabase could not start the email change. Check the address and try again.')
      }
      if (!data.user || data.user.id !== userId) {
        throw new Error('The email change could not be confirmed for this Admin identity.')
      }
      setCurrentEmail(data.user.email ?? currentEmail)
      setPendingEmail(data.user.new_email ?? targetEmail)
      setEmailFormOpen(false)
      setNewEmail('')
      setConfirmEmail('')
      setEmailMessage(`Supabase accepted the request. Confirm it from both ${currentEmail} and ${targetEmail}; the current email remains active until both confirmations are complete.`)
    } catch (submitError) {
      setEmailError(submitError instanceof Error
        ? submitError.message
        : 'Unable to request the email change.')
    } finally {
      setEmailSubmitting(false)
      emailRequestInFlight.current = false
    }
  }

  async function sendResetEmail() {
    if (resetRequestInFlight.current) return
    resetRequestInFlight.current = true
    setResetError('')
    setResetMessage('')
    setResetLoading(true)
    try {
      const { data, error: userError } = await supabase.auth.getUser()
      const currentUser = data.user
      if (
        userError
        || !currentUser?.email
        || currentUser.id !== userId
        || currentUser.email !== currentEmail
        || !currentUser.email_confirmed_at
        || !currentEmailVerified
      ) {
        setResetError('The verified email for this Admin session could not be confirmed. Refresh the session and try again.')
        return
      }
      await adminRequest<{ success: boolean }>({ action: 'reset-admin-password' })
      setResetMessage(`Supabase accepted the password reset request for ${currentUser.email}. Check that inbox and its spam folder; delivery cannot be confirmed here.`)
    } catch (resetError) {
      setResetError(resetError instanceof Error ? resetError.message : 'Unable to request a reset email.')
    } finally {
      setResetLoading(false)
      resetRequestInFlight.current = false
    }
  }

  return <div className="fixed inset-0 z-40 grid place-items-end bg-black/75 p-0 backdrop-blur-sm sm:place-items-center sm:p-5">
    <section role="dialog" aria-modal="true" aria-labelledby="admin-account-settings-heading" className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#15161d] p-5 shadow-2xl sm:rounded-3xl sm:p-7">
      <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/55 hover:text-white" aria-label="Close Admin account settings"><X size={18} /></button>
      <p className="text-[9px] font-bold uppercase tracking-[.2em] text-brand">Private account</p>
      <h2 id="admin-account-settings-heading" className="display-type mt-2 pr-12 text-3xl uppercase">Account settings</h2>
      <section className="mt-5 rounded-2xl border border-white/[.08] bg-white/[.02] p-4">
        <h3 className="text-sm font-semibold">Account Identity</h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <SettingsDetail label="Current verified email" value={currentEmail || email || 'Unavailable'} />
          <SettingsDetail label="Email verification" value={identityLoading ? 'Checking…' : identityError ? 'Unavailable' : currentEmailVerified ? 'Verified' : 'Not verified'} />
          <SettingsDetail label="Session expiry" value={expiry} />
        </dl>
        {identityError && <p role="alert" className="mt-3 text-sm text-red-200">{identityError}</p>}
        <button type="button" onClick={() => void refreshEmailStatus(true)} disabled={identityLoading} className="mt-3 min-h-10 rounded-full border border-white/15 px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 hover:border-white/30 disabled:opacity-50">{identityLoading ? 'Refreshing account status…' : 'Refresh account status'}</button>
      </section>
      <section className="mt-4 rounded-2xl border border-white/[.08] bg-white/[.02] p-4">
        <h3 className="text-sm font-semibold">Email &amp; Account Security</h3>
        {pendingEmail ? (
          <div className="mt-3 rounded-xl border border-amber-200/15 bg-amber-200/[.04] p-3">
            <p className="text-xs font-bold uppercase tracking-[.1em] text-amber-100">Email change pending</p>
            <p className="mt-2 break-all text-sm text-white/75">Requested address: {pendingEmail}</p>
            <p className="mt-2 text-xs leading-5 text-white/50">Confirm the change from both the current and new email inboxes. The current email remains active until both confirmations are complete.</p>
            <button type="button" onClick={() => void refreshEmailStatus(true)} disabled={identityLoading} className="mt-3 min-h-10 rounded-full border border-white/15 px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 hover:border-white/30 disabled:opacity-50">{identityLoading ? 'Refreshing…' : 'Refresh confirmation status'}</button>
          </div>
        ) : (
          <>
            <p className="mt-2 text-xs leading-5 text-white/45">Email updates use Supabase Auth verification. The production project requires confirmation at both the current and new addresses.</p>
            <button type="button" onClick={() => { setEmailFormOpen((value) => !value); setEmailError(''); setEmailMessage('') }} disabled={identityLoading || Boolean(identityError) || !currentEmailVerified} className="mt-3 min-h-10 rounded-full border border-white/15 px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-50">{emailFormOpen ? 'Cancel email change' : 'Change Email Address'}</button>
          </>
        )}
        {emailFormOpen && !pendingEmail && <form onSubmit={submitEmailChange} className="mt-4 grid gap-3 rounded-xl border border-white/[.07] bg-black/15 p-3">
          <label className="grid gap-2 text-[10px] font-bold uppercase tracking-wider text-white/45">New email address
            <input type="email" required autoComplete="email" value={newEmail} onChange={(event) => setNewEmail(event.target.value)} className="min-h-11 rounded-xl border border-white/10 bg-black/25 px-3 text-base normal-case tracking-normal text-white outline-none focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" />
          </label>
          <label className="grid gap-2 text-[10px] font-bold uppercase tracking-wider text-white/45">Confirm new email address
            <input type="email" required autoComplete="off" value={confirmEmail} onChange={(event) => setConfirmEmail(event.target.value)} className="min-h-11 rounded-xl border border-white/10 bg-black/25 px-3 text-base normal-case tracking-normal text-white outline-none focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" />
          </label>
          <button type="submit" disabled={emailSubmitting || identityLoading} className="min-h-10 rounded-full bg-brand px-4 text-xs font-black uppercase tracking-[.1em] disabled:cursor-wait disabled:opacity-50">{emailSubmitting ? 'Requesting confirmation…' : 'Submit email change request'}</button>
        </form>}
        {emailError && <p role="alert" className="mt-3 text-sm text-red-200">{emailError}</p>}
        {emailMessage && <p role="status" className="mt-3 text-sm text-emerald-200">{emailMessage}</p>}
      </section>
      <section className="mt-4 rounded-2xl border border-white/[.08] bg-white/[.02] p-4">
        <h3 className="text-sm font-semibold">Password Recovery</h3>
        <p className="mt-1 text-xs leading-5 text-white/45">Request a secure recovery link for this verified Admin email. No other address can be entered here.</p>
        <button type="button" onClick={() => void sendResetEmail()} disabled={resetLoading || identityLoading || Boolean(identityError) || !currentEmailVerified} className="mt-3 min-h-10 rounded-full border border-white/15 px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-50">{resetLoading ? 'Requesting reset email…' : 'Send Password Reset Email'}</button>
        {resetError && <p role="alert" className="mt-3 text-sm text-red-200">{resetError}</p>}
        {resetMessage && <p role="status" className="mt-3 text-sm text-emerald-200">{resetMessage}</p>}
      </section>
    </section>
  </div>
}

function SettingsDetail({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-white/[.07] bg-white/[.02] p-3">
    <dt className="text-[9px] font-bold uppercase tracking-[.15em] text-white/35">{label}</dt>
    <dd className="mt-1 break-all text-xs text-white/70">{value}</dd>
  </div>
}
