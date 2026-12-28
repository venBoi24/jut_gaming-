import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import {
  checkAdminAccess,
  checkAdminInvitation,
  completeAdminInvitation,
} from '../lib/admin'
import { supabase } from '../lib/supabase'

type SetupStatus = 'checking' | 'pending' | 'completed' | 'invalid'

const passwordRequirements = [
  { label: 'At least 12 characters', test: (value: string) => value.length >= 12 },
  { label: 'Uppercase and lowercase letters', test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value) },
  { label: 'A number', test: (value: string) => /\d/.test(value) },
  { label: 'A symbol', test: (value: string) => /[^a-zA-Z0-9]/.test(value) },
]

function PasswordInput({
  label,
  name,
  visible,
  onToggle,
  onChange,
}: {
  label: string
  name: string
  visible: boolean
  onToggle: () => void
  onChange?: (value: string) => void
}) {
  return (
    <label className="grid gap-2 text-xs font-bold uppercase tracking-[.12em] text-white/60">
      {label}
      <span className="relative">
        <input
          name={name}
          type={visible ? 'text' : 'password'}
          required
          minLength={12}
          autoComplete="new-password"
          onChange={(event) => onChange?.(event.currentTarget.value)}
          className="min-h-12 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 pr-20 text-base font-normal normal-case tracking-normal text-white outline-none focus:border-brand"
        />
        <button
          type="button"
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-pressed={visible}
          onClick={onToggle}
          className="absolute inset-y-0 right-3 text-[10px] font-bold uppercase tracking-wider text-white/50 hover:text-white"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </span>
    </label>
  )
}

export function AdminAccountSetupPage() {
  const { user, loading } = useAuth()
  const [status, setStatus] = useState<SetupStatus>('checking')
  const [statusMessage, setStatusMessage] = useState('')
  const [error, setError] = useState('')
  const [passwordSaved, setPasswordSaved] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [strength, setStrength] = useState<boolean[]>(passwordRequirements.map(() => false))

  useEffect(() => {
    if (loading) return
    if (!user) {
      setStatus('invalid')
      setStatusMessage('Sign in through the secure invitation link to verify this Admin setup session.')
      return
    }

    let active = true
    setStatus('checking')
    setError('')
    checkAdminInvitation()
      .then(async (invitation) => {
        if (!active) return
        if (invitation.completed) {
          const access = await checkAdminAccess()
          if (!active) return
          if (access === 'authorized') {
            setStatus('completed')
            setStatusMessage('This verified account already has Admin access.')
          } else {
            setStatus('invalid')
            setStatusMessage('Admin setup has already been used, but access could not be verified. Contact the project owner.')
          }
          return
        }
        setStatus('pending')
        setStatusMessage('The invitation session and verified email are confirmed by the secure Admin service.')
      })
      .catch(() => {
        if (!active) return
        setStatus('invalid')
        setStatusMessage('This session is not a valid pending Admin invitation. The link may be expired, already used, or temporarily unavailable.')
      })
    return () => { active = false }
  }, [loading, user?.id])

  async function activateAdminAccess() {
    const { error: refreshError } = await supabase.auth.refreshSession()
    if (refreshError) throw new Error('The verified invitation session could not be refreshed.')

    await completeAdminInvitation()

    const { error: roleRefreshError } = await supabase.auth.refreshSession()
    if (roleRefreshError || await checkAdminAccess() !== 'authorized') {
      throw new Error('The password was saved, but Admin access could not be verified. Retry activation.')
    }

    setStatus('completed')
    setStatusMessage('Password setup and Admin authorization are verified for this account.')
    setPasswordSaved(false)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const data = new FormData(form)
    const password = String(data.get('newPassword') ?? '')
    const confirmation = String(data.get('confirmPassword') ?? '')
    const checks = passwordRequirements.map(({ test }) => test(password))
    setStrength(checks)

    if (!checks[0] || checks.filter(Boolean).length < 3) {
      setError('Choose a stronger password that meets at least three of the four requirements.')
      return
    }
    if (password !== confirmation) {
      setError('The passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      const { error: passwordError } = await supabase.auth.updateUser({ password })
      if (passwordError) throw new Error('Supabase Auth could not update the password. Check the requirements and try again.')
      setPasswordSaved(true)
      form.reset()
      setStrength(passwordRequirements.map(() => false))
      await activateAdminAccess()
    } catch (setupError) {
      setError(setupError instanceof Error ? setupError.message : 'Admin setup could not be completed. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function retryActivation() {
    setError('')
    setSubmitting(true)
    try {
      await activateAdminAccess()
    } catch (setupError) {
      setError(setupError instanceof Error ? setupError.message : 'Admin activation could not be verified. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const strengthCount = strength.filter(Boolean).length
  const strengthLabel = strengthCount < 2 ? 'Weak' : strengthCount < 3 ? 'Fair' : strengthCount === 3 ? 'Good' : 'Strong'
  const strengthColor = strengthCount < 2 ? 'bg-red-400' : strengthCount < 3 ? 'bg-amber-300' : 'bg-green-400'

  return (
    <section className="min-h-[calc(100vh-80px)] px-4 pb-16 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#101116]/95 p-5 shadow-2xl sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[.24em] text-brand">JUT GAMING / Secure account setup</p>
        <h1 className="display-type mt-4 text-4xl uppercase leading-none sm:text-5xl">Admin account setup</h1>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[.03] p-4 text-sm leading-6 text-white/70" role="status" aria-live="polite">
          {status === 'checking' ? 'Verifying your existing invitation with the secure Admin service…' : statusMessage}
          {user?.email && status !== 'checking' && status !== 'invalid' && (
            <p className="mt-2 break-all font-semibold text-white">Verified account: {user.email}</p>
          )}
        </div>

        {status === 'pending' && !passwordSaved && (
          <form onSubmit={submit} className="mt-6 grid gap-4">
            <PasswordInput
              label="New password"
              name="newPassword"
              visible={showPassword}
              onToggle={() => setShowPassword((visible) => !visible)}
              onChange={(value) => setStrength(passwordRequirements.map(({ test }) => test(value)))}
            />
            <div className="grid gap-2">
              <PasswordInput
                label="Confirm new password"
                name="confirmPassword"
                visible={showConfirmation}
                onToggle={() => setShowConfirmation((visible) => !visible)}
              />
              <div aria-live="polite" className="text-xs text-white/55">
                <div className="flex items-center justify-between">
                  <span>Password strength</span>
                  <span className={strengthCount >= 3 ? 'text-green-300' : 'text-white/60'}>{strengthLabel}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div className={`h-full transition-all ${strengthColor}`} style={{ width: `${strengthCount * 25}%` }} />
                </div>
                <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                  {passwordRequirements.map(({ label }, index) => (
                    <li key={label} className={strength[index] ? 'text-green-300' : 'text-white/45'}>
                      {strength[index] ? '✓' : '•'} {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-xs leading-5 text-white/45">Your password is sent directly to Supabase Auth and is not stored by the JUT GAMING application.</p>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button disabled={submitting} className="min-h-12 rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em] disabled:cursor-wait disabled:opacity-60">
              {submitting ? 'Saving securely…' : 'Set password and activate Admin'}
            </button>
          </form>
        )}

        {status === 'pending' && passwordSaved && (
          <div className="mt-6 grid gap-4">
            <p role="status" className="text-sm text-amber-200">Your password was saved in Supabase Auth. Admin authorization is not yet verified.</p>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button onClick={retryActivation} disabled={submitting} className="min-h-12 rounded-full border border-white/20 text-xs font-black uppercase tracking-[.15em] hover:border-brand disabled:opacity-60">
              {submitting ? 'Verifying…' : 'Retry Admin activation'}
            </button>
          </div>
        )}

        {status === 'invalid' && (
          <div className="mt-6 grid gap-4">
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <Link to="/sign-in" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 text-xs font-black uppercase tracking-[.15em] hover:border-brand">Return to sign in</Link>
          </div>
        )}

        {status === 'completed' && (
          <div className="mt-6 grid gap-4">
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <Link to="/admin/users" className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[.15em]">Continue to Admin Dashboard</Link>
          </div>
        )}
      </div>
    </section>
  )
}
