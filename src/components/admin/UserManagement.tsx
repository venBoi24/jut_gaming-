import { useEffect, useId, useRef, useState } from 'react'
import { ArrowDownUp, CircleX, Filter, Mail, RefreshCw, Search, ShieldCheck, UserRound, Users, X } from 'lucide-react'
import { AdminSelect, type AdminSelectOption } from './AdminSelect'
import { matchesAdminUserSearch } from '../../../supabase/functions/_shared/admin-user-search'
import { adminRequest, type AdminUser } from '../../lib/admin'

type UserPage = {
  users: AdminUser[]
  total: number
  page: number
  pageSize: number
}

type UserAction = 'suspend-user' | 'reactivate-user' | 'reset-user-password'
type UserSortField = 'created_at' | 'full_name' | 'username' | 'email'

const fieldClass = 'min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white shadow-inner shadow-black/10 outline-none transition placeholder:text-white/30 focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40'
const secondaryButton = 'inline-flex min-h-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[.025] px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 shadow-sm transition duration-200 hover:border-brand/35 hover:bg-brand/[.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40'

const statusOptions: readonly AdminSelectOption[] = [
  { value: 'all', label: 'All statuses', compactLabel: 'All status' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
]

const verificationOptions: readonly AdminSelectOption[] = [
  { value: 'all', label: 'All accounts', compactLabel: 'All email' },
  { value: 'true', label: 'Verified' },
  { value: 'false', label: 'Pending' },
]

const sortOptions: readonly AdminSelectOption[] = [
  { value: 'created_at', label: 'Registration date', compactLabel: 'Joined' },
  { value: 'full_name', label: 'Full name', compactLabel: 'Name' },
  { value: 'username', label: 'Username' },
  { value: 'email', label: 'Email' },
]

function initials(user: Pick<AdminUser, 'full_name' | 'username' | 'email'>): string {
  const name = user.full_name || user.username || user.email || 'U'
  return name.trim().slice(0, 1).toUpperCase()
}

function formatDate(value: string | null): string {
  return value ? new Date(value).toLocaleString() : 'Not available'
}

export function UserManagement({ preview = false }: { preview?: boolean }) {
  return import.meta.env.DEV && preview ? <UserManagementPreview /> : <LiveUserManagement />
}

function UserManagementPreview() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'all' | AdminUser['status']>('all')
  const [verification, setVerification] = useState('all')
  const [sort, setSort] = useState<UserSortField>('created_at')
  const [direction, setDirection] = useState<'asc' | 'desc'>('desc')
  const [refreshNotice, setRefreshNotice] = useState(false)
  const [selected, setSelected] = useState<AdminUser | null>(null)
  const users: AdminUser[] = [
    { id: 'preview-user-1', email: 'player.one@example.test', full_name: 'Jordan Lee', username: 'jordanplays', phone: '', avatar_path: null, avatar_url: null, created_at: '2025-02-14T12:00:00Z', email_confirmed_at: '2025-02-14T12:10:00Z', last_sign_in_at: '2025-04-02T09:30:00Z', status: 'active', status_managed_here: false },
    { id: 'preview-user-2', email: 'player.two@example.test', full_name: 'Taylor Morgan', username: 'tmorgan', phone: '', avatar_path: null, avatar_url: null, created_at: '2025-03-01T08:00:00Z', email_confirmed_at: null, last_sign_in_at: null, status: 'suspended', status_managed_here: true },
  ]
  const filteredUsers = users.filter((user) =>
    matchesAdminUserSearch(user, search)
    && (status === 'all' || user.status === status)
    && (verification === 'all' || String(Boolean(user.email_confirmed_at)) === verification),
  ).sort((left, right) => {
    const leftValue = String(left[sort] ?? '').toLocaleLowerCase()
    const rightValue = String(right[sort] ?? '').toLocaleLowerCase()
    const result = leftValue.localeCompare(rightValue)
    return direction === 'asc' ? result : -result
  })

  function setSortField(value: string) {
    if (sort === value) {
      setDirection((current) => current === 'asc' ? 'desc' : 'asc')
    } else {
      setSort(value as UserSortField)
      setDirection(value === 'created_at' ? 'desc' : 'asc')
    }
  }

  return <section aria-labelledby="user-management-heading">
    <header className="border-b border-white/10 pb-6">
      <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / People</p>
      <h1 id="user-management-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">User management</h1>
      <p className="mt-2 text-sm text-amber-100/75">Development preview — synthetic accounts only. Admin actions are disabled.</p>
    </header>
    <UserManagementToolbar
      searchValue={search}
      onSearchChange={setSearch}
      status={status}
      onStatusChange={(value) => setStatus(value as typeof status)}
      verification={verification}
      onVerificationChange={setVerification}
      sort={sort}
      onSortChange={setSortField}
      onRefresh={() => setRefreshNotice(true)}
    />
    {refreshNotice && <p className="mt-4 text-xs text-white/45" role="status">Preview data refreshed.</p>}
    <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
      {filteredUsers.map((user) => <article key={user.id} className="min-w-0 rounded-2xl border border-white/10 bg-white/[.025] p-4">
        <div className="flex items-center gap-3"><Avatar user={user} /><div className="min-w-0 flex-1"><p className="truncate font-semibold">{user.full_name}</p><p className="truncate text-xs text-white/45">@{user.username}</p></div><StatusBadge status={user.status} /></div>
        <p className="mt-4 break-all text-sm text-white/65">{user.email}</p>
        <button type="button" className={`${secondaryButton} mt-4 w-full`} onClick={() => setSelected(user)}>View synthetic details</button>
      </article>)}
    </div>
    {filteredUsers.length === 0 && <p className="mt-5 text-sm text-white/50">No synthetic accounts match these filters.</p>}
    {selected && <div className="mt-5 rounded-2xl border border-brand/20 bg-brand/[.04] p-5">
      <div className="flex items-center justify-between"><h2 className="font-semibold">Synthetic account details</h2><button type="button" onClick={() => setSelected(null)} className="text-xs text-white/60">Close</button></div>
      <p className="mt-3 text-sm text-white/70">{selected.full_name} · {selected.email}</p>
      <p className="mt-2 text-xs text-amber-100/70">Suspension, reactivation, password reset, and deletion are unavailable in preview.</p>
    </div>}
  </section>
}

type UserManagementToolbarProps = {
  searchValue: string
  onSearchChange: (value: string) => void
  status: string
  onStatusChange: (value: string) => void
  verification: string
  onVerificationChange: (value: string) => void
  sort: string
  onSortChange: (value: string) => void
  onRefresh: () => void
}

function UserManagementToolbar({
  searchValue,
  onSearchChange,
  status,
  onStatusChange,
  verification,
  onVerificationChange,
  sort,
  onSortChange,
  onRefresh,
}: UserManagementToolbarProps) {
  const searchId = useId()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const mobileSearchButtonRef = useRef<HTMLButtonElement>(null)
  const mobileSearchPanelRef = useRef<HTMLDivElement>(null)
  const mobileSearchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!mobileSearchOpen) return
    mobileSearchInputRef.current?.focus()
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node
        && !mobileSearchPanelRef.current?.contains(event.target)
        && !mobileSearchButtonRef.current?.contains(event.target)
      ) {
        setMobileSearchOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [mobileSearchOpen])

  function closeMobileSearch() {
    setMobileSearchOpen(false)
    mobileSearchButtonRef.current?.focus()
  }

  return (
    <div className="relative mt-6">
      <span id={`${searchId}-description`} className="sr-only">Search matches names, usernames, and email addresses.</span>
      <div className="grid grid-cols-2 items-center gap-2 sm:gap-3 xl:grid-cols-[minmax(210px,1fr)_165px_175px_190px_auto]">
        <div className="min-w-0 sm:col-span-2 xl:col-span-1">
          <button
            ref={mobileSearchButtonRef}
            type="button"
            aria-label="Open user search"
            aria-expanded={mobileSearchOpen}
            aria-controls={`${searchId}-mobile`}
            onClick={() => setMobileSearchOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[.035] text-white/70 shadow-sm transition hover:border-brand/40 hover:bg-brand/[.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 active:scale-[.98] sm:hidden"
          >
            <Search size={18} aria-hidden="true" />
          </button>
          <label className="relative hidden min-w-0 sm:block" htmlFor={`${searchId}-desktop`}>
            <span className="sr-only">Search users</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35" size={16} aria-hidden="true" />
            <input
              id={`${searchId}-desktop`}
              aria-describedby={`${searchId}-description`}
              className={`${fieldClass} h-11 w-full pl-10`}
              type="search"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search users"
            />
          </label>
        </div>

        <AdminSelect
          ariaLabel="Account status"
          className="w-full min-w-0"
          leadingIcon={<Filter size={15} />}
          value={status}
          options={statusOptions}
          onChange={onStatusChange}
        />
        <AdminSelect
          ariaLabel="Email verification"
          className="w-full min-w-0"
          leadingIcon={<Mail size={15} />}
          value={verification}
          options={verificationOptions}
          onChange={onVerificationChange}
        />
        <AdminSelect
          ariaLabel="Sort by"
          className="w-full min-w-0"
          leadingIcon={<ArrowDownUp size={15} />}
          value={sort}
          options={sortOptions}
          onChange={onSortChange}
        />
        <button
          type="button"
          className={`${secondaryButton} col-span-2 w-full gap-2 sm:col-span-1 xl:col-span-1 xl:w-auto`}
          onClick={onRefresh}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Refresh
        </button>
      </div>

      {mobileSearchOpen && (
        <div
          ref={mobileSearchPanelRef}
          id={`${searchId}-mobile`}
          role="search"
          aria-label="Search users"
          className="absolute inset-x-0 top-0 z-[70] flex h-11 items-center gap-2 rounded-2xl border border-brand/35 bg-[#17181f]/[.98] px-3 shadow-[0_16px_40px_rgba(0,0,0,.55)] backdrop-blur-2xl focus-within:ring-2 focus-within:ring-brand/40 sm:hidden"
        >
          <Search size={16} className="shrink-0 text-white/40" aria-hidden="true" />
          <input
            ref={mobileSearchInputRef}
            type="search"
            aria-label="Search users"
            aria-describedby={`${searchId}-description`}
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault()
                closeMobileSearch()
              }
            }}
            placeholder="Name, username or email"
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
          {searchValue && (
            <button
              type="button"
              aria-label="Clear user search"
              onClick={() => {
                onSearchChange('')
                mobileSearchInputRef.current?.focus()
              }}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/45 transition hover:bg-white/[.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
            >
              <CircleX size={16} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            aria-label="Close user search"
            onClick={closeMobileSearch}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/55 transition hover:bg-white/[.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

function LiveUserManagement() {
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [verification, setVerification] = useState('all')
  const [sort, setSort] = useState<UserSortField>('created_at')
  const [direction, setDirection] = useState('desc')
  const [page, setPage] = useState(1)
  const [refreshKey, setRefreshKey] = useState(0)
  const [pageData, setPageData] = useState<UserPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [details, setDetails] = useState<AdminUser | null>(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')
  const [confirmAction, setConfirmAction] = useState<UserAction | null>(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim())
      setPage(1)
    }, 250)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    adminRequest<UserPage>({
      action: 'list-users',
      search,
      status,
      verified: verification,
      sort,
      direction,
      page,
      pageSize: 25,
    }).then((result) => {
      if (active) setPageData(result)
    }).catch((loadError: unknown) => {
      if (active) {
        setError(loadError instanceof Error ? loadError.message : 'Unable to load users.')
        setPageData(null)
      }
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [search, status, verification, sort, direction, page, refreshKey])

  useEffect(() => {
    if (!selectedId) {
      setDetails(null)
      return
    }
    let active = true
    setDetails(null)
    setDetailsLoading(true)
    setDetailsError('')
    adminRequest<{ user: AdminUser }>({ action: 'get-user', userId: selectedId })
      .then((result) => {
        if (active) setDetails(result.user)
      })
      .catch((loadError: unknown) => {
        if (active) {
          setDetailsError(loadError instanceof Error ? loadError.message : 'Unable to load account details.')
        }
      })
      .finally(() => {
        if (active) setDetailsLoading(false)
      })
    return () => { active = false }
  }, [selectedId, refreshKey])

  const totalPages = Math.max(1, Math.ceil((pageData?.total ?? 0) / 25))

  async function runAction() {
    if (!confirmAction || !details) return
    setActionLoading(true)
    setNotice('')
    try {
      await adminRequest<{ success: boolean }>({
        action: confirmAction,
        userId: details.id,
      })
      const message = confirmAction === 'suspend-user'
        ? `${details.full_name || details.email} was suspended.`
        : confirmAction === 'reactivate-user'
          ? `${details.full_name || details.email} was reactivated.`
          : `A password reset email was requested for ${details.email}.`
      setNotice(message)
      setConfirmAction(null)
      setRefreshKey((value) => value + 1)
    } catch (actionError) {
      setNotice(actionError instanceof Error ? actionError.message : 'The action could not be completed.')
    } finally {
      setActionLoading(false)
    }
  }

  function setSortField(value: string) {
    const field = value as UserSortField
    if (sort === field) {
      setDirection((current) => current === 'asc' ? 'desc' : 'asc')
    } else {
      setSort(field)
      setDirection(field === 'created_at' ? 'desc' : 'asc')
    }
    setPage(1)
  }

  return (
    <section aria-labelledby="user-management-heading">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / People</p>
          <h1 id="user-management-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">User management</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">Manage verified account data and access through server-authorized Supabase operations.</p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm text-white/50">
          <Users size={16} aria-hidden="true" />
          <span>{pageData?.total ?? 0} accounts</span>
        </div>
      </header>

      <UserManagementToolbar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        status={status}
        onStatusChange={(value) => { setStatus(value); setPage(1) }}
        verification={verification}
        onVerificationChange={(value) => { setVerification(value); setPage(1) }}
        sort={sort}
        onSortChange={setSortField}
        onRefresh={() => setRefreshKey((value) => value + 1)}
      />

      {notice && <p className="mt-4 rounded-xl border border-white/10 bg-white/[.03] p-3 text-sm text-white/75" role="status">{notice}</p>}
      {error && <p className="mt-5 rounded-xl border border-red-400/30 bg-red-400/[.06] p-4 text-sm text-red-200" role="alert">{error}</p>}

      {loading ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[.02] p-8 text-sm text-white/50" role="status">Loading real Supabase accounts…</div>
      ) : error ? null : pageData?.users.length ? (
        <>
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-white/10 bg-white/[.02] md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] text-left">
                <thead className="bg-white/[.035] text-[10px] uppercase tracking-[.16em] text-white/40">
                  <tr>
                    <th className="px-5 py-4 font-bold">User</th>
                    <th className="px-5 py-4 font-bold">Contact</th>
                    <th className="px-5 py-4 font-bold">Registered</th>
                    <th className="px-5 py-4 font-bold">Verification</th>
                    <th className="px-5 py-4 font-bold">Status</th>
                    <th className="px-5 py-4 text-right font-bold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[.07]">
                  {pageData.users.map((user) => (
                    <tr key={user.id} className="hover:bg-white/[.025]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar user={user} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">{user.full_name || 'Name not provided'}</p>
                            <p className="mt-1 text-xs text-white/45">{user.username ? `@${user.username}` : 'No username'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate text-sm text-white/75">{user.email || 'No email'}</p>
                        <p className="mt-1 text-xs text-white/40">{user.phone || 'No phone'}</p>
                      </td>
                      <td className="px-5 py-4 text-sm text-white/60">{new Date(user.created_at).toLocaleDateString()}</td>
                      <td className="px-5 py-4"><VerificationBadge verified={Boolean(user.email_confirmed_at)} /></td>
                      <td className="px-5 py-4"><StatusBadge status={user.status} /></td>
                      <td className="px-5 py-4 text-right">
                        <button type="button" className={secondaryButton} onClick={() => setSelectedId(user.id)}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 md:hidden">
            {pageData.users.map((user) => (
              <article key={user.id} className="min-w-0 rounded-2xl border border-white/10 bg-white/[.025] p-4">
                <div className="flex items-center gap-3">
                  <Avatar user={user} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{user.full_name || 'Name not provided'}</p>
                    <p className="mt-1 truncate text-xs text-white/45">{user.username ? `@${user.username}` : user.email}</p>
                  </div>
                  <StatusBadge status={user.status} />
                </div>
                <p className="mt-4 break-all text-sm text-white/65">{user.email || 'No email'}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-white/45">
                  <VerificationBadge verified={Boolean(user.email_confirmed_at)} />
                  <span>{new Date(user.created_at).toLocaleDateString()}</span>
                </div>
                <button type="button" className={`${secondaryButton} mt-4 w-full`} onClick={() => setSelectedId(user.id)}>View account</button>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-white/45">Showing {Math.min((page - 1) * 25 + 1, pageData.total)}–{Math.min(page * 25, pageData.total)} of {pageData.total}</p>
            <div className="flex gap-2">
              <button type="button" className={secondaryButton} disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
              <span className="self-center px-2 text-xs text-white/55">Page {page} of {totalPages}</span>
              <button type="button" className={secondaryButton} disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</button>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/[.015] p-8 text-center">
          <UserRound className="mx-auto text-white/35" size={24} aria-hidden="true" />
          <h2 className="mt-3 font-semibold">No accounts found</h2>
          <p className="mt-1 text-sm text-white/45">There are no real Supabase accounts matching these filters.</p>
        </div>
      )}

      {selectedId && (
        <UserDetailsDialog
          user={details}
          loading={detailsLoading}
          error={detailsError}
          confirmAction={confirmAction}
          actionLoading={actionLoading}
          onClose={() => { setSelectedId(null); setConfirmAction(null); setNotice('') }}
          onAction={setConfirmAction}
          onConfirm={() => void runAction()}
        />
      )}
    </section>
  )
}

function Avatar({ user }: { user: Pick<AdminUser, 'full_name' | 'username' | 'email' | 'avatar_url'> }) {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[.06] text-sm font-bold text-brand">
      {user.avatar_url
        ? <img src={user.avatar_url} alt="" className="h-full w-full object-cover" />
        : initials(user)}
    </span>
  )
}

function VerificationBadge({ verified }: { verified: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 text-xs ${verified ? 'text-emerald-300' : 'text-amber-200'}`}>
    {verified ? <ShieldCheck size={14} aria-hidden="true" /> : <span className="h-1.5 w-1.5 rounded-full bg-amber-200" aria-hidden="true" />}
    {verified ? 'Verified' : 'Pending'}
  </span>
}

function StatusBadge({ status }: { status: AdminUser['status'] }) {
  return <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${status === 'active' ? 'border-emerald-300/20 bg-emerald-300/[.06] text-emerald-200' : 'border-amber-200/20 bg-amber-200/[.06] text-amber-100'}`}>
    {status}
  </span>
}

function UserDetailsDialog({
  user,
  loading,
  error,
  confirmAction,
  actionLoading,
  onClose,
  onAction,
  onConfirm,
}: {
  user: AdminUser | null
  loading: boolean
  error: string
  confirmAction: UserAction | null
  actionLoading: boolean
  onClose: () => void
  onAction: (action: UserAction | null) => void
  onConfirm: () => void
}) {
  const displayName = user?.full_name || user?.email || 'selected user'
  const actionTitle = confirmAction === 'suspend-user'
    ? 'Suspend this account?'
    : confirmAction === 'reactivate-user'
      ? 'Reactivate this account?'
      : 'Send a password reset email?'
  const actionDescription = confirmAction === 'suspend-user'
    ? 'The account will be banned through Supabase Auth and blocked from protected content, including existing sessions.'
    : confirmAction === 'reactivate-user'
      ? 'Supabase Auth will remove this Admin-managed ban and restore access to protected content.'
      : `Supabase Auth will send a recovery link to ${user?.email || 'the registered email address'}. No password will be set or shown.`

  return (
    <div className="fixed inset-0 z-[120] grid place-items-end overflow-y-auto bg-black/75 p-0 backdrop-blur-sm sm:place-items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-detail-heading"
        className="relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#111218] p-5 shadow-2xl sm:rounded-3xl sm:p-7"
      >
        <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/55 hover:text-white" aria-label="Close user details">
          <X size={18} />
        </button>
        <p className="text-[10px] font-black uppercase tracking-[.2em] text-brand">Account record</p>
        <h2 id="user-detail-heading" className="display-type mt-2 pr-12 text-3xl uppercase">User details</h2>
        {loading && <p className="mt-6 text-sm text-white/50" role="status">Loading account details…</p>}
        {error && <p className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[.05] p-3 text-sm text-red-200" role="alert">{error}</p>}
        {user && !loading && (
          <>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-4">
              <Avatar user={user} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-semibold">{user.full_name || 'Name not provided'}</p>
                <p className="truncate text-sm text-white/50">{user.email}</p>
              </div>
              <StatusBadge status={user.status} />
            </div>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <Detail label="Username" value={user.username ? `@${user.username}` : 'Not provided'} />
              <Detail label="Phone" value={user.phone || 'Not provided'} />
              <Detail label="Registered" value={formatDate(user.created_at)} />
              <Detail label="Email verified" value={formatDate(user.email_confirmed_at)} />
              <Detail label="Last sign-in" value={formatDate(user.last_sign_in_at)} />
              <Detail label="Admin-managed suspension" value={user.status_managed_here ? 'Yes' : 'No'} />
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              {user.status === 'active' ? (
                <button type="button" className="min-h-10 rounded-full border border-amber-200/25 px-4 text-xs font-bold uppercase tracking-[.1em] text-amber-100 hover:bg-amber-200/[.06]" onClick={() => onAction('suspend-user')}>Suspend</button>
              ) : user.status_managed_here ? (
                <button type="button" className="min-h-10 rounded-full border border-emerald-200/25 px-4 text-xs font-bold uppercase tracking-[.1em] text-emerald-100 hover:bg-emerald-200/[.06]" onClick={() => onAction('reactivate-user')}>Reactivate</button>
              ) : (
                <p className="self-center text-xs text-amber-100/70">Suspension is managed outside this dashboard.</p>
              )}
              <button type="button" className={secondaryButton} onClick={() => onAction('reset-user-password')}>Request password reset</button>
              <button type="button" className={`${secondaryButton} border-red-300/15 text-red-200/50`} disabled title="Blocked until user-owned data dependencies and retention rules are reviewed">Delete unavailable</button>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/15 bg-amber-200/[.035] p-3 text-xs leading-5 text-amber-100/75">
              <ShieldCheck className="mt-0.5 shrink-0" size={15} aria-hidden="true" />
              Permanent deletion is disabled: profiles cascade with Auth deletion, but Storage objects have no Auth-user foreign key, avatar paths are not foreign keys, SCIM-linked accounts restrict deletion, and retention/cleanup rules still need owner approval.
            </div>
          </>
        )}
        {confirmAction && user && (
          <div className="fixed inset-0 z-[130] grid place-items-center bg-black/80 p-4">
            <section role="alertdialog" aria-modal="true" aria-labelledby="confirm-user-action" className="w-full max-w-md rounded-2xl border border-white/10 bg-[#191a21] p-6 shadow-2xl">
              <h3 id="confirm-user-action" className="display-type text-2xl uppercase">{actionTitle}</h3>
              <p className="mt-3 text-sm font-semibold text-white/85">{displayName}</p>
              <p className="mt-2 text-sm leading-6 text-white/55">{actionDescription}</p>
              <div className="mt-6 flex justify-end gap-2">
                <button type="button" className={secondaryButton} onClick={() => onAction(null)} disabled={actionLoading}>Cancel</button>
                <button type="button" className="min-h-10 rounded-full bg-brand px-4 text-xs font-black uppercase tracking-[.1em] disabled:opacity-50" onClick={onConfirm} disabled={actionLoading}>
                  {actionLoading ? 'Working…' : 'Confirm'}
                </button>
              </div>
            </section>
          </div>
        )}
      </section>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-white/[.07] bg-white/[.02] p-3">
    <dt className="text-[9px] font-bold uppercase tracking-[.15em] text-white/35">{label}</dt>
    <dd className="mt-1 break-words text-sm text-white/75">{value}</dd>
  </div>
}
