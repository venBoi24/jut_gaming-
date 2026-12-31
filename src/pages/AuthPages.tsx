import { FormEvent, useEffect, useRef, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { normalizeUsername, validateUsername } from '../lib/username'
import { AccountNavigation } from '../components/auth/AccountNavigation'
import { useTurnstile, verificationRequiredMessage } from '../components/auth/useTurnstile'
import { BrandLogo } from '../components/ui/BrandLogo'
import { authErrorMessage } from '../lib/auth-errors'
import { completeGoogleOAuth, safeAuthDestination, startGoogleOAuth } from '../lib/google-oauth'
import {
  clearPendingSignup,
  consumeConfirmedSignup,
  getPendingSignup,
  rememberConfirmedSignup,
  rememberPendingSignup,
} from '../lib/signup-confirmation'
import {
  evaluatePasswordStrength,
  meetsPasswordStrength,
  passwordRequirements,
} from '../lib/password-strength'
import {
  adminRequest,
  checkAdminAccess,
  checkAdminAccessForUser,
  checkAdminInvitation,
  completeAdminInvitation,
} from '../lib/admin'

const passwordResetRedirectUrl = 'https://jutgaming.vercel.app/reset-password'

function safeReturnTo(search: string): string {
  return safeAuthDestination(new URLSearchParams(search).get('returnTo'))
}

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="site-section min-h-[calc(100vh-80px)] px-5 pb-20 pt-32 sm:px-8"><div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#101116]/90 p-6 shadow-2xl sm:p-10"><p className="text-xs font-bold uppercase tracking-[.24em] text-brand">JUT GAMING / Account</p><h1 className="display-type mt-4 text-5xl uppercase leading-none">{title}</h1>{children}</div></section>
}
function Field({ label, name, type = 'text', required = true, defaultValue, autoComplete }: { label: string; name: string; type?: string; required?: boolean; defaultValue?: string; autoComplete?: string }) { return <label className="grid min-w-0 gap-2 text-xs font-bold uppercase tracking-[.12em] text-white/60">{label}<input name={name} type={type} required={required} defaultValue={defaultValue} autoComplete={autoComplete} className="min-h-12 min-w-0 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-brand" /></label> }
function Notice({ message, error = false }: { message: string; error?: boolean }) { return <p role={error ? 'alert' : 'status'} className={`mt-4 text-sm ${error ? 'text-red-300' : 'text-green-300'}`}>{message}</p> }
function PasswordField({ label, name, minLength, onChange, autoComplete }: { label: string; name: string; minLength?: number; onChange?: (value: string) => void; autoComplete?: string }) { const [visible, setVisible] = useState(false); return <label className="grid gap-2 text-xs font-bold uppercase tracking-[.12em] text-white/60">{label}<span className="relative"><input name={name} type={visible ? 'text' : 'password'} required minLength={minLength} autoComplete={autoComplete} onChange={(event) => onChange?.(event.currentTarget.value)} className="min-h-12 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 pr-20 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-brand" /><button type="button" onClick={() => setVisible((value) => !value)} className="absolute inset-y-0 right-0 min-w-11 text-[10px] font-bold uppercase tracking-wider text-white/50 hover:text-white">{visible ? 'Hide' : 'Show'}</button></span></label> }

function GoogleButton({ destination, label, disabled, busy, onBusyChange }: {
  destination: string; label: string; disabled: boolean; busy: boolean; onBusyChange: (busy: boolean) => void
}) {
  const { user } = useAuth()
  const [error, setError] = useState('')
  const inFlight = useRef(false)
  useEffect(() => {
    function resume(event: PageTransitionEvent) {
      if (!event.persisted || !inFlight.current) return
      inFlight.current = false
      onBusyChange(false)
      setError('Google sign-in was interrupted. Please try again.')
    }
    window.addEventListener('pageshow', resume)
    return () => window.removeEventListener('pageshow', resume)
  }, [onBusyChange])
  if (user) return <Link to="/account" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-6 text-sm font-bold text-white hover:border-brand">Already signed in — My account</Link>
  async function start() {
    if (inFlight.current) return
    inFlight.current = true
    onBusyChange(true)
    setError('')
    try {
      await startGoogleOAuth(destination)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Google sign-in could not be started. Please try again.')
      inFlight.current = false
      onBusyChange(false)
    }
  }
  return <>
    <button type="button" onClick={() => void start()} disabled={disabled || busy} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/20 bg-white px-5 text-sm font-bold text-[#202124] hover:bg-[#f1f3f4] disabled:cursor-wait disabled:opacity-60">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.7 1.22 9.2 3.6l6.85-6.85C35.9 2.4 30.5 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.73 17.73 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.07 11.07 0 0 1-4.8 7.27l7.73 6C44.38 38.12 46.98 31.98 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59a14.41 14.41 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.72l-7.73-6c-2.15 1.45-4.92 2.32-8.17 2.32-6.27 0-11.57-4.23-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
      {busy ? 'Connecting to Google…' : label}
    </button>
    {error && <Notice message={error} error />}
  </>
}

export function SignUpPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [googleSubmitting, setGoogleSubmitting] = useState(false)
  const [registered, setRegistered] = useState<'confirmed' | 'confirmation' | null>(
    () => getPendingSignup() ? 'confirmation' : null,
  )
  const requestInFlight = useRef(false)
  const turnstile = useTurnstile('sign_up', 'compact')

  useEffect(() => {
    if (consumeConfirmedSignup()) navigate('/sign-in', { replace: true })
  }, [navigate])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (requestInFlight.current) return
    setError('')
    const data = new FormData(event.currentTarget)
    const firstName = String(data.get('firstName') ?? '').trim()
    const lastName = String(data.get('lastName') ?? '').trim()
    if (!firstName || !lastName) return setError('Enter your first and last name.')
    const password = String(data.get('password') ?? '')
    if (password !== data.get('confirmPassword')) return setError('Passwords do not match.')
    const username = normalizeUsername(String(data.get('username') ?? ''))
    const usernameError = validateUsername(username)
    if (usernameError) return setError(usernameError)
    if (!turnstile.token) return setError(verificationRequiredMessage)
    const fallback = 'Unable to create your account. Check your details and try again.'
    const startedAt = Date.now()
    requestInFlight.current = true
    setSubmitting(true)
    try {
      const { data: result, error: signUpError } = await supabase.auth.signUp({
        email: String(data.get('email') ?? '').trim(),
        password,
        options: {
          captchaToken: turnstile.token,
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: `${firstName} ${lastName}`, username },
        },
      })
      if (!signUpError) {
        if (result.session) clearPendingSignup()
        else if (result.user?.id) rememberPendingSignup(result.user.id, startedAt)
        else console.warn('Signup response did not include an account identifier. Use the sign-in link after verification.')
        setRegistered(result.session ? 'confirmed' : 'confirmation')
      }
      else if (signUpError.message.includes('username')) setError('That username is already in use.')
      else if (signUpError.code === 'weak_password') setError(signUpError.message)
      else setError(authErrorMessage(signUpError, fallback))
    } catch {
      console.error('Registration request could not be completed.')
      setError(fallback)
    } finally {
      turnstile.reset()
      requestInFlight.current = false
      setSubmitting(false)
    }
  }
  if (registered) return (
    <Shell title={registered === 'confirmed' ? 'Account created' : 'Check your email'}>
      <p role="status" className="mt-8 text-sm leading-6 text-green-300">
        {registered === 'confirmed'
          ? 'Your account is ready.'
          : 'Registration received. Open the verification link in your email, then return to this tab and refresh to sign in. You can also use the sign-in link below. If you already have an account, sign in or reset your password instead.'}
      </p>
      <Link onClick={clearPendingSignup} className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-xs font-black uppercase tracking-[.15em]" to={registered === 'confirmed' ? '/account' : '/sign-in'}>
        {registered === 'confirmed' ? 'My account' : 'Go to sign in'}
      </Link>
      {registered === 'confirmation' && <button type="button" onClick={() => { clearPendingSignup(); setRegistered(null) }} className="ml-4 mt-4 text-sm text-brand">Try registration again</button>}
    </Shell>
  )

  return (
    <section className="site-section min-h-[calc(100vh-80px)] bg-[#050604] px-4 pb-20 pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-[#171918] p-5 shadow-2xl sm:p-9">
        <div className="text-center">
          <BrandLogo className="mx-auto h-16 w-16 object-contain" />
          <p className="mt-3 text-xs font-bold uppercase tracking-[.2em] text-brand">JUT GAMING / Account</p>
          <h1 className="display-type mt-3 text-4xl uppercase leading-none sm:text-5xl">Create your account</h1>
          <p className="mt-3 text-sm text-white/60">Join the JUT GAMING community.</p>
        </div>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <div className="grid gap-4 min-[400px]:grid-cols-2">
            <Field label="First name" name="firstName" autoComplete="given-name" />
            <Field label="Last name" name="lastName" autoComplete="family-name" />
          </div>
          <Field label="Username" name="username" autoComplete="nickname" />
          <p className="-mt-2 text-xs text-white/50">Use 3–5 letters, numbers or underscores.</p>
          <Field label="Email" name="email" type="email" autoComplete="username" />
          <PasswordField label="Password" name="password" minLength={6} autoComplete="new-password" />
          <PasswordField label="Confirm password" name="confirmPassword" minLength={6} autoComplete="new-password" />
          <div className="grid gap-2">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-white/60">Human verification</p>
            {turnstile.widget}
          </div>
          {error && <Notice message={error} error />}
          <button type="submit" disabled={submitting || googleSubmitting} className="mt-2 min-h-12 rounded-xl bg-brand px-6 text-xs font-black uppercase tracking-[.15em] hover:bg-[#ff514a] disabled:cursor-wait disabled:opacity-60">
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-white/40" aria-hidden="true"><span className="h-px flex-1 bg-white/10" />or<span className="h-px flex-1 bg-white/10" /></div>
          <GoogleButton destination={safeAuthDestination(new URLSearchParams(location.search).get('returnTo'), '/account')} label="Sign up with Google" disabled={submitting} busy={googleSubmitting} onBusyChange={setGoogleSubmitting} />
          <p className="text-center text-sm text-white/60">Already a member? <Link className="font-bold text-brand" to="/sign-in">Sign in</Link></p>
        </form>
      </div>
    </section>
  )
}
export function SignInPage() {
  const navigate = useNavigate(); const location = useLocation(); const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [googleSubmitting, setGoogleSubmitting] = useState(false)
  const turnstile = useTurnstile('sign_in', 'responsive')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('')
    if (!turnstile.token) return setError(verificationRequiredMessage)
    const captchaToken = turnstile.token
    const invalidCredentials = 'Invalid username/email or password. Please try again.'
    setSubmitting(true)
    try {
      const data = new FormData(event.currentTarget)
      const identifier = String(data.get('username')).trim()
      const password = String(data.get('password'))
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)
      let signedInUser: User | null = null
      if (isEmail) {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({ email: identifier, password, options: { captchaToken } })
        if (signInError) {
          setError(authErrorMessage(signInError, invalidCredentials))
          return
        }
        signedInUser = signInData.user
      } else {
        const result = await supabase.functions.invoke('sign-in-with-username', { body: { username: identifier, password, captchaToken } })
        if (result.error || !result.data?.session) {
          setError(result.error ? authErrorMessage(result.error, invalidCredentials) : invalidCredentials)
          return
        }
        const { data: sessionData, error: sessionError } = await supabase.auth.setSession(result.data.session)
        if (sessionError) {
          setError('Unable to start your session.')
          return
        }
        signedInUser = sessionData.user
      }

      if (!signedInUser) {
        setError('Unable to confirm your signed-in account. Please try again.')
        return
      }
      const destination = safeReturnTo(location.search)
      const access = await checkAdminAccessForUser(signedInUser)
      if (access === 'authorized') {
        navigate(destination.startsWith('/admin/') ? destination : '/admin/users', { replace: true })
      } else {
        navigate(destination.startsWith('/admin') ? '/' : destination, { replace: true })
      }
    } catch {
      setError('Sign-in could not be completed. Please try again.')
    } finally {
      turnstile.reset()
      setSubmitting(false)
    }
  }
  return (
    <section className="site-section min-h-[calc(100vh-80px)] bg-[#050604] px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#171918] p-5 shadow-2xl sm:p-9">
        <div className="text-center">
          <BrandLogo className="mx-auto h-16 w-16 object-contain" />
          <p className="mt-3 text-xs font-bold uppercase tracking-[.2em] text-brand">JUT GAMING / Account</p>
          <h1 className="display-type mt-3 text-4xl uppercase leading-none sm:text-5xl">Welcome back</h1>
          <p className="mt-3 text-sm text-white/60">Sign in to continue your JUT GAMING experience.</p>
        </div>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <Field label="Username or email address" name="username" autoComplete="username" />
          <PasswordField label="Password" name="password" autoComplete="current-password" />
          <Link className="-mt-2 inline-flex min-h-11 items-center justify-self-end text-sm font-bold text-brand hover:text-white" to="/forgot-password">Forgot password?</Link>
          <div className="grid gap-2">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-white/60">Human verification</p>
            {turnstile.widget}
          </div>
          {error && <Notice message={error} error />}
          <button type="submit" disabled={submitting || googleSubmitting} className="min-h-12 rounded-xl bg-brand px-6 text-xs font-black uppercase tracking-[.15em] hover:bg-[#ff514a] disabled:cursor-wait disabled:opacity-60">
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-white/40" aria-hidden="true">
            <span className="h-px flex-1 bg-white/10" />or<span className="h-px flex-1 bg-white/10" />
          </div>
          <GoogleButton destination={safeReturnTo(location.search)} label="Continue with Google" disabled={submitting} busy={googleSubmitting} onBusyChange={setGoogleSubmitting} />
          <Link className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-6 text-xs font-black uppercase tracking-[.15em] text-white hover:border-brand" to="/sign-up">Create account</Link>
        </form>
      </div>
    </section>
  )
}
export function ForgotPasswordPage() {
  const [message, setMessage] = useState(''); const [error, setError] = useState(''); const [submitting, setSubmitting] = useState(false)
  const requestInFlight = useRef(false)
  const turnstile = useTurnstile('account_email', 'compact')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (requestInFlight.current) return
    if (!turnstile.token) return setError(verificationRequiredMessage)
    requestInFlight.current = true
    setError(''); setSubmitting(true)
    const email = String(new FormData(e.currentTarget).get('email')).trim()
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: passwordResetRedirectUrl, captchaToken: turnstile.token })
      if (resetError) setError(authErrorMessage(resetError, 'Unable to send the reset link. Please try again.'))
      else setMessage('If that email is registered, a reset link is on its way. Check your inbox.')
    } catch {
      setError('Unable to send the reset link. Please try again.')
    } finally {
      turnstile.reset()
      requestInFlight.current = false
      setSubmitting(false)
    }
  }
  return <Shell title="Reset password"><form onSubmit={submit} className="mt-8 grid gap-4"><Field label="Email address" name="email" type="email" autoComplete="username" />{turnstile.widget}{error && <Notice message={error} error />}{message && <Notice message={message} />}<button disabled={submitting} className="min-h-12 rounded-full bg-brand text-xs font-black uppercase tracking-[.15em] disabled:opacity-60">{submitting ? 'Sending…' : 'Send reset link'}</button><Link className="text-center text-sm text-brand" to="/sign-in">Back to sign in</Link></form></Shell>
}
export function ResetPasswordPage() {
  const { user, loading, passwordRecoveryActive, clearPasswordRecovery } = useAuth()
  const [searchParams] = useSearchParams()
  const invitationFlow = searchParams.get('flow') === 'admin-invite'
  const [invitationState, setInvitationState] = useState<'checking' | 'pending' | 'complete' | 'invalid'>(
    invitationFlow ? 'checking' : 'invalid',
  )
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState<boolean[]>(() => evaluatePasswordStrength(''))
  const [recoverySessionStatus, setRecoverySessionStatus] = useState<'checking' | 'valid' | 'invalid'>(
    passwordRecoveryActive ? 'checking' : 'invalid',
  )

  useEffect(() => {
    if (invitationFlow || loading) return
    let active = true
    if (!passwordRecoveryActive || !user) {
      setRecoverySessionStatus('invalid')
      return () => { active = false }
    }
    setRecoverySessionStatus('checking')
    supabase.auth.getUser().then(({ data, error: sessionError }) => {
      if (active) {
        setRecoverySessionStatus(
          !sessionError && data.user?.id === user.id ? 'valid' : 'invalid',
        )
      }
    }).catch(() => {
      if (active) setRecoverySessionStatus('invalid')
    })
    return () => { active = false }
  }, [invitationFlow, loading, passwordRecoveryActive, user?.id])

  useEffect(() => {
    if (!invitationFlow || loading) return
    if (!user) {
      setInvitationState('invalid')
      return
    }

    let active = true
    setInvitationState('checking')
    checkAdminInvitation().then((result) => {
      if (active) setInvitationState(result.completed ? 'complete' : 'pending')
    }).catch(() => {
      if (active) {
        setError('This is not an active Admin invitation session.')
        setInvitationState('invalid')
      }
    })
    return () => { active = false }
  }, [invitationFlow, loading, user?.id])

  async function finishInvitationSetup() {
    const { error: refreshError } = await supabase.auth.refreshSession()
    if (refreshError) throw new Error('The invitation session could not be refreshed.')

    await completeAdminInvitation()

    const { error: roleRefreshError } = await supabase.auth.refreshSession()
    if (roleRefreshError || await checkAdminAccess() !== 'authorized') {
      throw new Error('Admin authorization could not be confirmed after setup.')
    }

    setInvitationState('complete')
    setPasswordSaved(false)
    clearPasswordRecovery()
    setSuccess(true)
    setMessage('')
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(''); setMessage('')
    const form = e.currentTarget
    setSubmitting(true)
    try {
      if (invitationFlow && passwordSaved) {
        await finishInvitationSetup()
        return
      }
      if (!invitationFlow) {
        if (!passwordRecoveryActive || recoverySessionStatus !== 'valid') {
          clearPasswordRecovery()
          setError('This password recovery session is no longer valid. Request a new reset link.')
          return
        }
        const { data: sessionData, error: sessionError } = await supabase.auth.getUser()
        if (sessionError || sessionData.user?.id !== user?.id) {
          clearPasswordRecovery()
          setRecoverySessionStatus('invalid')
          setError('This password recovery session is no longer valid. Request a new reset link.')
          return
        }
      }

      const data = new FormData(form)
      const password = String(data.get('password'))
      const confirm = String(data.get('confirmPassword'))
      const strength = evaluatePasswordStrength(password)
      setPasswordStrength(strength)
      if (!meetsPasswordStrength(strength)) {
        setError('Use at least 12 characters and meet at least three of the four strength requirements.')
        return
      }
      if (password !== confirm) {
        setError('Passwords do not match.')
        return
      }

      const { error: updateError } = await supabase.auth.updateUser({ password })
      if (updateError) {
        setError(updateError.message)
        return
      }

      if (invitationFlow) {
        setPasswordSaved(true)
        form.reset()
        setPasswordStrength(evaluatePasswordStrength(''))
        await finishInvitationSetup()
        return
      }

      clearPasswordRecovery()
      setSuccess(true)
      form.reset()
      setPasswordStrength(evaluatePasswordStrength(''))
      const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession()
      if (refreshError || !refreshData.user) {
        setMessage('Your password was updated, but your session could not be refreshed. Sign in again with the new password.')
        return
      }
      try {
        if (await checkAdminAccessForUser(refreshData.user) === 'authorized') {
          await adminRequest<{ success: boolean }>({ action: 'password-updated' })
        }
      } catch {
        setMessage('Password updated, but the Admin audit event could not be recorded.')
      }
    } catch {
      setError(invitationFlow
        ? 'Your password is saved, but Admin setup could not be confirmed. Retry secure setup or contact the project owner.'
        : 'Password update failed. The recovery link may have expired.')
    } finally {
      setSubmitting(false)
    }
  }
  if (success) return <Shell title="Password updated successfully"><p className="mt-8 text-sm leading-6 text-white/65">Your password has been changed successfully. You can now sign in using your new password.</p>{message && <Notice message={message} error />}<Link className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em]" to="/sign-in">Sign in now</Link><Link className="ml-4 text-sm text-brand" to="/">Back to home</Link></Shell>
  if (invitationFlow && invitationState === 'complete') return <Shell title="Admin invitation complete"><p className="mt-8 text-sm leading-6 text-white/65">Admin setup is complete. Sign in through the normal JUT GAMING login page to continue.</p><Link className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em]" to="/sign-in">Continue to sign in</Link></Shell>
  if (loading || (invitationFlow && user && invitationState === 'checking') || (!invitationFlow && passwordRecoveryActive && recoverySessionStatus === 'checking')) return <Shell title="Checking secure link"><p className="mt-8 text-sm text-white/60">Verifying your recovery or Admin invitation session…</p></Shell>
  if (!user || (!passwordRecoveryActive && !(invitationFlow && invitationState === 'pending'))) return <Shell title="Reset link unavailable"><p className="mt-8 text-sm leading-6 text-white/65">{error || 'This recovery or invitation link is missing, expired, or invalid.'} Request a new password recovery link or contact the project owner for a new Admin invitation.</p><Link className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em]" to="/forgot-password">Request another reset link</Link></Shell>
  const strengthCount = passwordStrength.filter(Boolean).length
  const strengthLabel = strengthCount < 2 ? 'Weak' : strengthCount < 3 ? 'Fair' : strengthCount === 3 ? 'Good' : 'Strong'
  const strengthColor = strengthCount < 2 ? 'bg-red-400' : strengthCount < 3 ? 'bg-amber-300' : 'bg-green-400'
  return <Shell title={passwordSaved ? 'Finish Admin setup' : 'Choose a new password'}><form onSubmit={submit} className="mt-8 grid gap-4">{passwordSaved ? <p className="text-sm leading-6 text-white/65">Your password has been saved. Retry the server-verified Admin setup to finish activation.</p> : <><PasswordField label="New password" name="password" minLength={12} autoComplete="new-password" onChange={(value) => setPasswordStrength(evaluatePasswordStrength(value))} /><PasswordField label="Confirm new password" name="confirmPassword" minLength={12} autoComplete="new-password" /><div aria-live="polite" className="text-xs text-white/55"><div className="flex items-center justify-between"><span>Password strength</span><span className={strengthCount >= 3 ? 'text-green-300' : 'text-white/60'}>{strengthLabel}</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true"><div className={`h-full transition-all ${strengthColor}`} style={{ width: `${strengthCount * 25}%` }} /></div><ul className="mt-3 grid gap-1 sm:grid-cols-2">{passwordRequirements.map(({ label }, index) => <li key={label} className={passwordStrength[index] ? 'text-green-300' : 'text-white/45'}>{passwordStrength[index] ? '✓' : '•'} {label}</li>)}</ul></div><p className="text-xs text-white/45">Use at least 12 characters and meet three of the four listed requirements.</p></>}{error && <Notice message={error} error />}{message && <Notice message={message} />}{passwordSaved && error && <button type="submit" disabled={submitting} className="min-h-12 rounded-full bg-brand text-xs font-black uppercase tracking-[.15em] disabled:opacity-60">{submitting ? 'Updating…' : 'Retry Admin setup'}</button>}{!passwordSaved && <button type="submit" disabled={submitting} className="min-h-12 rounded-full bg-brand text-xs font-black uppercase tracking-[.15em] disabled:opacity-60">{submitting ? 'Updating…' : 'Update password'}</button>}</form></Shell>
}
export function AccountPage() {
  const { user, loading, signOut } = useAuth(); const navigate = useNavigate()
  const [profile, setProfile] = useState({ full_name: '', username: '', avatar_path: '' }); const [message, setMessage] = useState(''); const [error, setError] = useState(''); const [signOutError, setSignOutError] = useState(''); const [signingOut, setSigningOut] = useState(false); const [avatarPreview, setAvatarPreview] = useState(''); const [avatarUrl, setAvatarUrl] = useState(''); const [editing, setEditing] = useState(false); const [saving, setSaving] = useState(false); const [profileLoading, setProfileLoading] = useState(false); const [profileLoaded, setProfileLoaded] = useState(false)
  async function loadProfile() { if (!user) return; setProfileLoading(true); setProfileLoaded(false); setError(''); const { data: authData, error: authError } = await supabase.auth.getUser(); if (authError || !authData.user || authData.user.id !== user.id) { setProfileLoading(false); setError('Your authenticated session could not be verified. Please sign in again.'); return } const { data, error } = await supabase.from('profiles').select('full_name,username,avatar_path').eq('id', authData.user.id).maybeSingle(); setProfileLoading(false); if (error) { setError(error.code === '42501' ? 'Your profile cannot be read because your account does not currently have profile access.' : `Unable to load your profile: ${error.message}`); return } if (!data) { setError('Your profile record has not been created yet.'); return } setProfile({ ...data, avatar_path: data.avatar_path || '' }); setProfileLoaded(true) }
  useEffect(() => { loadProfile() }, [user])
  useEffect(() => { let active = true; if (!profile.avatar_path) { setAvatarUrl(''); return () => { active = false } }; supabase.storage.from('avatars').createSignedUrl(profile.avatar_path, 60).then(({ data }) => { if (active) setAvatarUrl(data?.signedUrl || '') }); return () => { active = false } }, [profile.avatar_path])
  async function save(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setError(''); setMessage(''); if (!user) return setError('Your session has expired. Please sign in again.'); const data = new FormData(event.currentTarget); const fullName = String(data.get('fullName')).trim(); const username = normalizeUsername(String(data.get('username'))); const usernameError = validateUsername(username); if (usernameError) return setError(usernameError); const changes: { full_name?: string; username?: string } = {}; if (fullName !== profile.full_name) changes.full_name = fullName; if (username !== profile.username) changes.username = username; if (Object.keys(changes).length === 0) { setEditing(false); return } setSaving(true); const { error } = await supabase.from('profiles').update(changes).eq('id', user.id); setSaving(false); if (error) setError(error.code === '23505' ? 'That username is already in use.' : error.message); else { await loadProfile(); setMessage('Profile updated.'); setEditing(false); window.dispatchEvent(new Event('jut-profile-updated')) } }
  async function avatarUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file || !user) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5_000_000) {
      setError('Choose a JPG, PNG, or WebP image under 5 MB.')
      return
    }
    setAvatarPreview(URL.createObjectURL(file))
    const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1]
    const previousPath = profile.avatar_path
    const path = `${user.id}/${crypto.randomUUID()}.${extension}`
    const { error: uploadError } = await supabase.storage.from('avatars').upload(path, file, {
      upsert: false,
      contentType: file.type,
      cacheControl: '3600',
    })
    if (uploadError) {
      setError(uploadError.message)
      return
    }
    const { error: updateError } = await supabase.from('profiles').update({ avatar_path: path }).eq('id', user.id)
    if (updateError) {
      await supabase.storage.from('avatars').remove([path])
      setError(updateError.message)
      return
    }
    if (previousPath) {
      const { error: cleanupError } = await supabase.storage.from('avatars').remove([previousPath])
      if (cleanupError) {
        setError('Profile updated, but the previous picture could not be removed.')
        return
      }
    }
    setMessage('Profile picture updated.')
    window.dispatchEvent(new Event('jut-profile-updated'))
    await loadProfile()
  }
  async function handleSignOut() {
    setSignOutError('')
    setSigningOut(true)
    try {
      await signOut()
      navigate('/')
    } catch {
      setSignOutError('Sign out could not be completed. Please try again.')
    } finally {
      setSigningOut(false)
    }
  }
  if (loading) return <Shell title="Account"><p className="mt-8 text-white/60">Loading session…</p></Shell>
  if (!user) return <Shell title="Sign in required"><p className="mt-8 text-white/60">Your account is the key to protected JUT content.</p><Link className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-xs font-black uppercase tracking-[.15em]" to="/sign-in?returnTo=/account">Sign in</Link></Shell>
  if (profileLoading || !profileLoaded) return <Shell title="My profile"><p className="mt-8 text-sm text-white/65">{profileLoading ? 'Loading your profile…' : error}</p>{!profileLoading && error && <button type="button" onClick={() => void loadProfile()} className="mt-6 min-h-11 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em]">Retry</button>}</Shell>
  const avatar = avatarPreview || avatarUrl
  const initials = (profile.username || profile.full_name || user.email || 'A').slice(0, 1).toUpperCase()
  return <Shell title="My profile"><AccountNavigation /><div className="mt-8 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div className="flex items-center gap-4"><div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/5 text-3xl font-black text-brand">{avatar ? <img src={avatar} alt="Profile avatar" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} /> : initials}</div><div><p className="text-xl font-bold text-white">{profile.full_name || 'Not provided'}</p><p className="mt-1 text-sm text-white/55">@{profile.username || 'Not provided'}</p><p className="mt-2 inline-flex rounded-full border border-brand/40 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">{user.email_confirmed_at ? 'Email verified' : 'Verification pending'}</p></div></div><button type="button" onClick={() => { setEditing(true); setMessage(''); setError('') }} className="min-h-11 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em]">Edit profile</button></div>{editing ? <form key={`${profile.username}-${profile.full_name}`} onSubmit={save} className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-[#15151e] p-5 sm:p-6"><h2 className="display-type text-2xl uppercase">Edit profile</h2><div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/5 text-xl font-black text-brand">{avatar ? <img src={avatar} alt="" className="h-full w-full object-cover" /> : initials}</div><label className="cursor-pointer rounded-full border border-white/20 px-4 py-3 text-xs font-bold uppercase tracking-[.1em] hover:border-brand">Edit photo<input type="file" accept="image/jpeg,image/png,image/webp" onChange={avatarUpload} className="sr-only" /></label></div><Field label="Full name" name="fullName" defaultValue={profile.full_name} autoComplete="name" /><Field label="Username" name="username" defaultValue={profile.username} autoComplete="nickname" />{error && <Notice message={error} error />}{message && <Notice message={message} />}<div className="flex flex-wrap gap-3"><button disabled={saving} className="min-h-11 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em] disabled:opacity-60">{saving ? 'Saving…' : 'Save changes'}</button><button type="button" onClick={() => { setEditing(false); setAvatarPreview(''); setError(''); setMessage('') }} className="min-h-11 rounded-full border border-white/20 px-5 text-xs font-black uppercase tracking-[.12em]">Cancel</button></div></form> : <><div className="mt-6 grid gap-4 sm:grid-cols-2"><InfoCard title="Personal information"><InfoRow label="Full name" value={profile.full_name} /><InfoRow label="Username" value={profile.username ? `@${profile.username}` : ''} /></InfoCard><InfoCard title="Account information"><InfoRow label="Email address" value={user.email} /><InfoRow label="Email status" value={user.email_confirmed_at ? 'Verified' : 'Verification pending'} />  <InfoRow label="Member since" value={user.created_at ? new Date(user.created_at).toLocaleDateString() : ''} /></InfoCard>  </div></>}<button type="button" disabled={signingOut} onClick={() => void handleSignOut()} className="mt-8 rounded-full border border-white/20 px-6 py-3 text-xs font-black uppercase tracking-[.15em] hover:border-brand disabled:cursor-wait disabled:opacity-50">{signingOut ? 'Signing out…' : 'Log out'}</button>{signOutError && <Notice message={signOutError} error />}</Shell>
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) { return <section className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><h2 className="display-type text-2xl uppercase">{title}</h2><div className="mt-4 grid gap-4">{children}</div></section> }
function InfoRow({ label, value }: { label: string; value?: string | null }) { return <div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-white/40">{label}</p><p className="mt-1 break-words text-sm text-white/80">{value || 'Not provided'}</p></div> }

export function AccountSettingsPage() {
  const { user, loading } = useAuth()
  const [authUser, setAuthUser] = useState(user)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [cooldownUntil, setCooldownUntil] = useState(0)
  const [clock, setClock] = useState(() => Date.now())
  const [passwordResetStatus, setPasswordResetStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [passwordResetMessage, setPasswordResetMessage] = useState('')
  const passwordResetRequestInFlight = useRef(false)
  const turnstile = useTurnstile('account_email', 'compact')
  useEffect(() => { setAuthUser(user) }, [user])
  useEffect(() => {
    if (!cooldownUntil) return
    const timer = window.setInterval(() => setClock(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [cooldownUntil])
  if (loading) return <Shell title="Account settings"><p className="mt-8 text-white/60">Loading session…</p></Shell>
  if (!user) return <Shell title="Sign in required"><Link className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-xs font-black uppercase tracking-[.15em]" to="/sign-in?returnTo=/account/settings">Sign in</Link></Shell>
  const currentEmail = authUser?.email || user.email || ''
  const pendingEmail = authUser?.new_email || ''
  const isCurrentEmailVerified = Boolean(authUser?.email && authUser.email_confirmed_at)
  const cooldownSeconds = Math.max(0, Math.ceil((cooldownUntil - clock) / 1000))
  async function refreshAuthStatus() {
    setRefreshing(true); setError('')
    const { data, error: refreshError } = await supabase.auth.getUser()
    setRefreshing(false)
    if (refreshError || !data.user) setError('Unable to refresh your email status. Please try again.')
    else { setAuthUser(data.user); setMessage('Email status refreshed.') }
  }
  async function changeEmail(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setError(''); setMessage(''); const value = new FormData(event.currentTarget).get('email')?.toString().trim() || ''; if (!value) return; const { error: updateError } = await supabase.auth.updateUser({ email: value }, { emailRedirectTo: `${window.location.origin}/auth/callback` }); if (updateError) setError(updateError.message); else { setMessage('Check the confirmation email(s) to approve the new address.'); await refreshAuthStatus() } }
  async function resendVerification() { if (!currentEmail || cooldownSeconds > 0) return; setError(''); setMessage(''); if (!turnstile.token) return setError(verificationRequiredMessage); const { error: resendError } = await supabase.auth.resend({ type: 'signup', email: currentEmail, options: { captchaToken: turnstile.token } }); turnstile.reset(); setCooldownUntil(Date.now() + 60000); if (resendError) setError(authErrorMessage(resendError, 'Unable to resend verification right now. Please wait and try again.')); else setMessage('Verification email sent. Check your inbox.') }
  async function resendEmailChange() { if (!pendingEmail || cooldownSeconds > 0) return; setError(''); setMessage(''); if (!turnstile.token) return setError(verificationRequiredMessage); const { error: resendError } = await supabase.auth.resend({ type: 'email_change', email: pendingEmail, options: { captchaToken: turnstile.token } }); turnstile.reset(); setCooldownUntil(Date.now() + 60000); if (resendError) setError(authErrorMessage(resendError, 'Unable to resend the confirmation right now. Please wait before trying again.')); else setMessage('Confirmation email sent. Check the relevant inboxes.') }
  async function sendPasswordResetEmail() {
    if (passwordResetRequestInFlight.current) return
    if (!turnstile.token) {
      setPasswordResetStatus('error')
      setPasswordResetMessage(verificationRequiredMessage)
      return
    }
    passwordResetRequestInFlight.current = true
    setPasswordResetStatus('sending')
    setPasswordResetMessage('')
    try {
      const { data, error: userError } = await supabase.auth.getUser()
      const verifiedUser = data.user
      if (userError || !verifiedUser?.email || verifiedUser.id !== user?.id) {
        setPasswordResetStatus('error')
        setPasswordResetMessage('Your authenticated email could not be verified. Refresh your session and try again.')
        return
      }
      setAuthUser(verifiedUser)
      if (!verifiedUser.email_confirmed_at) {
        setPasswordResetStatus('error')
        setPasswordResetMessage('Verify this account email before requesting a password reset.')
        return
      }
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        verifiedUser.email,
        { redirectTo: passwordResetRedirectUrl, captchaToken: turnstile.token },
      )
      turnstile.reset()
      if (resetError) {
        setPasswordResetStatus('error')
        setPasswordResetMessage(authErrorMessage(resetError, 'Unable to request a reset email right now. Please try again.'))
        return
      }
      setPasswordResetStatus('sent')
      setPasswordResetMessage(`Supabase accepted the reset request for ${verifiedUser.email}. Check that inbox and its spam folder; delivery cannot be confirmed here.`)
    } catch {
      setPasswordResetStatus('error')
      setPasswordResetMessage('Unable to request a reset email right now. Please try again.')
    } finally {
      passwordResetRequestInFlight.current = false
    }
  }

  return <Shell title="Account settings"><AccountNavigation /><section className="mt-8 grid gap-4"><div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6"><h2 className="display-type text-2xl uppercase">Email address</h2><p className="mt-4 text-sm text-white/65">Current active email: <span className="text-white">{currentEmail}</span></p>{pendingEmail && <p className="mt-2 text-sm text-amber-200">Pending email: <span className="text-white">{pendingEmail}</span></p>}<form onSubmit={changeEmail} className="mt-6 grid gap-4"><Field label="New email address" name="email" type="email" autoComplete="email" /><button disabled={Boolean(pendingEmail)} className="min-h-11 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em] disabled:cursor-not-allowed disabled:opacity-50">{pendingEmail ? 'Confirmation pending' : 'Update email'}</button></form></div><div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6"><h2 className="display-type text-2xl uppercase">Email verification</h2>{pendingEmail ? <><p className="mt-4 text-sm font-bold uppercase tracking-[.12em] text-amber-200">Status: Pending verification</p><p className="mt-3 text-sm leading-6 text-white/65">The pending email is not your active login identifier yet. Complete the confirmation email(s), then refresh this status.</p><div className="mt-5 flex flex-wrap gap-3"><button type="button" onClick={() => void resendEmailChange()} disabled={cooldownSeconds > 0} className="min-h-11 rounded-full border border-white/20 px-5 text-xs font-black uppercase tracking-[.1em] disabled:cursor-wait disabled:opacity-50">{cooldownSeconds > 0 ? `Resend available in ${cooldownSeconds}s` : 'Resend confirmation'}</button><button type="button" onClick={() => void refreshAuthStatus()} disabled={refreshing} className="min-h-11 rounded-full border border-brand/50 px-5 text-xs font-black uppercase tracking-[.1em] disabled:opacity-50">{refreshing ? 'Checking…' : 'Refresh status'}</button></div></> : <><p className="mt-4 text-sm text-white/65">Status: <span className="text-brand">{authUser?.email_confirmed_at ? 'Verified' : 'Verification pending'}</span></p>{!authUser?.email_confirmed_at && <button type="button" onClick={() => void resendVerification()} disabled={cooldownSeconds > 0} className="mt-5 min-h-11 rounded-full border border-white/20 px-5 text-xs font-black uppercase tracking-[.1em] disabled:opacity-50">{cooldownSeconds > 0 ? `Resend available in ${cooldownSeconds}s` : 'Resend verification email'}</button>}<button type="button" onClick={() => void refreshAuthStatus()} disabled={refreshing} className="ml-3 mt-5 min-h-11 rounded-full border border-brand/50 px-5 text-xs font-black uppercase tracking-[.1em] disabled:opacity-50">{refreshing ? 'Checking…' : 'Refresh status'}</button></>}{error && <Notice message={error} error />}{message && <Notice message={message} />}</div><div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6"><h2 className="display-type text-2xl uppercase">Password recovery</h2><p className="mt-4 text-sm text-white/65">Verified account email: <span className="break-all text-white">{currentEmail || 'Unavailable'}</span></p><p className="mt-2 text-sm text-white/65">Account verification: <span className={isCurrentEmailVerified ? 'text-green-300' : 'text-amber-200'}>{isCurrentEmailVerified ? 'Verified' : 'Not verified'}</span></p><p className="mt-3 text-sm leading-6 text-white/55">A secure recovery link will be requested for this account’s verified email. You cannot enter another address here.</p><div className="mt-5">{turnstile.widget}</div><button type="button" onClick={() => void sendPasswordResetEmail()} disabled={!isCurrentEmailVerified || passwordResetStatus === 'sending'} className="mt-5 min-h-11 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em] disabled:cursor-not-allowed disabled:opacity-50">{passwordResetStatus === 'sending' ? 'Requesting reset email…' : 'Send Password Reset Email'}</button>{passwordResetMessage && <Notice message={passwordResetMessage} error={passwordResetStatus === 'error'} />}</div><Link className="text-sm text-brand" to="/forgot-password">Forgot password?</Link></section></Shell>
}

export function AuthCallbackPage() {
  const { user, loading, passwordRecoveryActive, markPasswordRecovery } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const callbackStarted = useRef(false)
  const mounted = useRef(false)
  const [callbackError, setCallbackError] = useState('')
  const [callbackComplete, setCallbackComplete] = useState(false)
  const [callbackType, setCallbackType] = useState('')
  const [confirmedUser, setConfirmedUser] = useState(user)
  const [emailChangeVerified, setEmailChangeVerified] = useState(false)

  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  useEffect(() => {
    if (loading || callbackStarted.current) return
    callbackStarted.current = true
    async function completeCallback() {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
      const code = searchParams.get('code')
      const type = searchParams.get('type') || hashParams.get('type') || ''
      const googleFlow = searchParams.get('flow') === 'google'
      if (window.location.search || window.location.hash) {
        window.history.replaceState(window.history.state, '', window.location.pathname)
      }
      const previousUser = user
      let recoveryEventObserved = passwordRecoveryActive
      const { data: recoveryListener } = supabase.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') recoveryEventObserved = true
      })
      let emailChangeProof = false
      let signupProof = false
      const expectedEmail = previousUser?.new_email
      const previousEmail = previousUser?.email
      try {
        if (googleFlow) {
          if (mounted.current) setCallbackType('google')
          const result = await completeGoogleOAuth(searchParams, hashParams)
          const access = await checkAdminAccessForUser(result.user)
          const destination = access === 'authorized'
            ? (result.destination.startsWith('/admin/') ? result.destination : '/admin/users')
            : (result.destination.startsWith('/admin') ? '/' : result.destination)
          if (mounted.current) navigate(destination, { replace: true })
          return
        }
        const providerError = searchParams.get('error_description')
          || hashParams.get('error_description')
          || searchParams.get('error')
          || hashParams.get('error')
        if (providerError) {
          if (mounted.current) setCallbackError('This confirmation link is invalid, expired, or no longer available.')
          return
        }
        if (mounted.current) setCallbackType(type)
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code)
          if (error) {
            if (mounted.current) setCallbackError('This confirmation link is invalid or has expired.')
            return
          }
          emailChangeProof = type === 'email_change'
          signupProof = type === 'signup'
        } else if (type === 'signup') {
          const tokenHash = searchParams.get('token_hash') || hashParams.get('token_hash')
          const accessToken = hashParams.get('access_token')
          const refreshToken = hashParams.get('refresh_token')
          if (tokenHash) {
            const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'signup' })
            if (error) {
              if (mounted.current) setCallbackError('This confirmation link is invalid, expired, or already used.')
              return
            }
          } else if (accessToken && refreshToken) {
            const { error } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
            if (error) {
              if (mounted.current) setCallbackError('This confirmation session is invalid or has expired.')
              return
            }
          } else {
            if (mounted.current) setCallbackError('This confirmation link is invalid, expired, or already used.')
            return
          }
          signupProof = true
        } else if (type === 'email_change') {
          const tokenHash = searchParams.get('token_hash') || hashParams.get('token_hash')
          const accessToken = hashParams.get('access_token')
          const refreshToken = hashParams.get('refresh_token')
          if (tokenHash) {
            const { error } = await supabase.auth.verifyOtp({
              token_hash: tokenHash,
              type: 'email_change',
            })
            if (error) {
              if (mounted.current) setCallbackError('This email-change link is invalid, expired, or already used.')
              return
            }
            emailChangeProof = true
          } else if (accessToken && refreshToken) {
            const { error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            })
            if (error) {
              if (mounted.current) setCallbackError('This email-change session is invalid or has expired.')
              return
            }
            emailChangeProof = true
          } else {
            if (mounted.current) setCallbackError('This email-change link is invalid, expired, or already used.')
            return
          }
        }

        const { data, error } = await supabase.auth.getUser()
        if (error || !data.user) {
          if (mounted.current) setCallbackError('This confirmation link is invalid, expired, or no longer available.')
          return
        }
        if (type === 'email_change' && previousUser && data.user.id !== previousUser.id) {
          const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' })
          if (mounted.current) {
            setCallbackError(signOutError
              ? 'The email-change link belongs to a different account. Sign out manually before using that link.'
              : 'The email-change link belongs to a different account. Sign in to the intended account and request a new change.')
          }
          return
        }

        if (type === 'signup' && (!signupProof || !data.user.email_confirmed_at)) {
          if (mounted.current) setCallbackError('Supabase did not confirm this email. Request a new verification link.')
          return
        }

        if (type === 'invite' || (type === 'signup' && data.user.app_metadata?.admin_invitation_pending === true)) {
          try {
            const invitation = await checkAdminInvitation()
            if (mounted.current && invitation.eligible) {
              navigate('/auth/admin-setup', { replace: true })
              return
            }
          } catch {
            if (type === 'invite' && mounted.current) {
              setCallbackError('This Admin invitation is invalid, expired, or no longer authorized.')
            }
          }
          if (type === 'invite') return
        }
        if (type === 'recovery' || passwordRecoveryActive || recoveryEventObserved) {
          if (!recoveryEventObserved) {
            if (!mounted.current) return
            setCallbackError('This recovery link did not establish a valid password-recovery session.')
            return
          }
          markPasswordRecovery()
          navigate('/reset-password', { replace: true })
          return
        }
        if (type === 'email_change') {
          if (!emailChangeProof) {
            if (mounted.current) setCallbackError('This email-change link did not establish a verified Supabase session.')
            return
          }
          let confirmedUser = data.user
          if (!confirmedUser.new_email) {
            const { error: refreshError } = await supabase.auth.refreshSession()
            if (refreshError) {
              if (mounted.current) setCallbackError('Supabase accepted the confirmation, but the session could not be refreshed. Sign in and refresh Account Settings.')
              return
            }
            const { data: refreshedData, error: refreshedError } = await supabase.auth.getUser()
            if (refreshedError || !refreshedData.user || refreshedData.user.id !== data.user.id) {
              if (mounted.current) setCallbackError('The confirmed Auth identity could not be refreshed. Sign in and check Account Settings.')
              return
            }
            confirmedUser = refreshedData.user
          }
          const expectedEmailMatches = expectedEmail
            ? confirmedUser.email?.toLocaleLowerCase() === expectedEmail.toLocaleLowerCase()
            : !previousEmail || confirmedUser.email?.toLocaleLowerCase() !== previousEmail.toLocaleLowerCase()
          const confirmed = Boolean(
            !confirmedUser.new_email
            && confirmedUser.email_confirmed_at
            && expectedEmailMatches,
          )
          if (!confirmed && !confirmedUser.new_email) {
            if (mounted.current) setCallbackError('Supabase did not complete this email change. Request a new verified change from Account Settings.')
            return
          }
          if (mounted.current) setEmailChangeVerified(confirmed)
          if (mounted.current) setConfirmedUser(confirmedUser)
          if (mounted.current) setCallbackComplete(true)
          return
        }

        if (type === 'signup') rememberConfirmedSignup(data.user.id)
        if (mounted.current) {
          setConfirmedUser(data.user)
          setCallbackComplete(true)
        }
      } catch (error) {
        if (mounted.current) setCallbackError(googleFlow && error instanceof Error ? error.message : 'This confirmation link could not be verified. Request a new link and try again.')
      } finally {
        recoveryListener.subscription.unsubscribe()
      }
    }
    void completeCallback()
  }, [loading, searchParams])
  const checking = loading || (!callbackComplete && !callbackError)
  const activeUser = confirmedUser || user
  const isEmailChange = callbackType === 'email_change'
  const isSignup = callbackType === 'signup'
  const isGoogle = callbackType === 'google'
  const emailChangePending = Boolean(activeUser?.new_email)
  const successTitle = isEmailChange ? 'Email address updated' : 'Email confirmation complete'
  const successMessage = isEmailChange
    ? 'Your email address was updated successfully. You can continue to JUT GAMING.'
    : isSignup
      ? 'Your email address is verified. Return to your original JUT GAMING tab and refresh to sign in, or sign in here.'
      : 'Your email address is verified. You can continue to JUT GAMING.'
  const emailChangeIncomplete = isEmailChange && !emailChangePending && !emailChangeVerified
  return <Shell title={checking ? (searchParams.get('flow') === 'google' ? 'Checking secure session' : 'Checking email') : callbackError ? (isGoogle ? 'Google sign-in unavailable' : 'Confirmation unavailable') : emailChangePending ? 'Email confirmation pending' : emailChangeIncomplete ? 'Confirmation incomplete' : activeUser?.email_confirmed_at ? successTitle : 'Verification pending'}>
    <p className="mt-8 text-sm leading-6 text-white/65">
      {checking ? 'Confirming your secure session…' : callbackError || (emailChangePending ? 'This confirmation was received, but the new email is not active yet. Complete the remaining confirmation step, then return to Account Settings.' : emailChangeIncomplete ? 'Supabase did not confirm that the pending email became active. Refresh Account Settings and complete any remaining confirmation step.' : (activeUser?.email_confirmed_at ? successMessage : 'This link may be expired or invalid. Request a new verification email from your account.'))}
    </p>
    <Link to={activeUser && !isSignup && !isGoogle ? '/account/settings' : '/sign-in'} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em]">{activeUser && !isSignup && !isGoogle ? 'Continue to Account Settings' : 'Return to sign in'}</Link>
  </Shell>
}
