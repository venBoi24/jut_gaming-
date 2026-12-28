import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, ScrollText } from 'lucide-react'
import { AdminSelect } from './AdminSelect'
import { isAdminPermissionError } from '../../lib/admin'
import { supabase } from '../../lib/supabase'

type ActivityLog = {
  id: string
  actor_id: string
  actor_role: 'admin' | 'user' | 'system'
  action: string
  target_user_id: string | null
  result: 'pending' | 'success' | 'failure'
  metadata: Record<string, unknown>
  created_at: string
}

const pageSize = 25
const actionOptions = [
  ['admin.session_started', 'Admin login'],
  ['admin.session_ended', 'Admin logout'],
  ['admin.password_reset_requested', 'Admin password reset'],
  ['admin.password_updated', 'Admin password changed'],
  ['user.registered', 'User registered'],
  ['user.suspended', 'User suspended'],
  ['user.reactivated', 'User reactivated'],
  ['user.password_reset_requested', 'User password reset'],
  ['user.deletion_blocked', 'Deletion blocked'],
]

export function ActivityLogs({ preview = false }: { preview?: boolean }) {
  return import.meta.env.DEV && preview ? <ActivityLogsPreview /> : <LiveActivityLogs />
}

function ActivityLogsPreview() {
  const examples: ActivityLog[] = [
    { id: 'preview-log-1', actor_id: 'preview-admin-uuid', actor_role: 'admin', action: 'user.suspended', target_user_id: 'preview-user-2', result: 'success', metadata: { source: 'synthetic preview' }, created_at: '2025-04-02T10:15:00Z' },
    { id: 'preview-log-2', actor_id: 'preview-admin-uuid', actor_role: 'admin', action: 'admin.session_started', target_user_id: null, result: 'success', metadata: { source: 'synthetic preview' }, created_at: '2025-04-02T09:00:00Z' },
  ]
  return <section aria-labelledby="activity-logs-heading">
    <header className="border-b border-white/10 pb-6">
      <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / Accountability</p>
      <h1 id="activity-logs-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">Activity logs</h1>
      <p className="mt-2 text-sm text-amber-100/75">Development preview — synthetic examples only. No audit log is queried.</p>
    </header>
    <ul className="mt-5 divide-y divide-white/[.07] rounded-2xl border border-white/10 bg-white/[.02]">
      {examples.map((log) => <li key={log.id} className="p-4 sm:p-5">
        <p className="font-semibold text-white/80">{log.action.replace(/\./g, ' ').replace(/_/g, ' ')}</p>
        <p className="mt-1 text-xs text-white/45">{new Date(log.created_at).toLocaleString()} · {log.result}</p>
        <p className="mt-2 break-all text-xs text-white/50">Synthetic actor: {log.actor_id} · Target: {log.target_user_id ?? 'Not applicable'}</p>
      </li>)}
    </ul>
  </section>
}

function LiveActivityLogs() {
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [action, setAction] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [throughDate, setThroughDate] = useState('')
  const [page, setPage] = useState(1)
  const [refreshKey, setRefreshKey] = useState(0)
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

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

    let query = supabase
      .from('admin_activity_logs')
      .select('id,actor_id,actor_role,action,target_user_id,result,metadata,created_at', { count: 'exact' })
      .order('created_at', { ascending: false })

    if (action) query = query.eq('action', action)
    if (fromDate) query = query.gte('created_at', `${fromDate}T00:00:00.000Z`)
    if (throughDate) {
      const to = new Date(`${throughDate}T00:00:00.000Z`)
      to.setUTCDate(to.getUTCDate() + 1)
      query = query.lt('created_at', to.toISOString())
    }

    const safeSearch = search.replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 80)
    if (safeSearch) {
      const idPattern = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i
      query = idPattern.test(safeSearch)
        ? query.or(`action.ilike.%${safeSearch}%,target_user_id.eq.${safeSearch}`)
        : query.ilike('action', `%${safeSearch}%`)
    }

    void Promise.resolve(query.range((page - 1) * pageSize, page * pageSize - 1))
      .then(({ data, error: queryError, count }) => {
        if (!active) return
        if (queryError) {
          setLogs([])
          setTotal(0)
          setError(isAdminPermissionError(queryError)
            ? 'Your Admin permission is no longer active. Sign in again or contact the project owner.'
            : 'Activity logs are unavailable. Confirm the Admin data migration and account authorization.')
          return
        }
        setLogs((data ?? []) as ActivityLog[])
        setTotal(count ?? 0)
      })
      .catch(() => {
        if (!active) return
        setLogs([])
        setTotal(0)
        setError('Activity logs are unavailable because the request failed.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [action, fromDate, throughDate, search, page, refreshKey])

  const pages = Math.max(1, Math.ceil(total / pageSize))

  return (
    <section aria-labelledby="activity-logs-heading">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / Accountability</p>
          <h1 id="activity-logs-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">Activity logs</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">Audit events written by trusted Supabase Edge Functions and the registration trigger.</p>
        </div>
        <button type="button" onClick={() => setRefreshKey((value) => value + 1)} className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/15 bg-white/[.025] px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 shadow-sm transition duration-200 hover:border-brand/35 hover:bg-brand/[.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">Refresh</button>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_220px_160px_160px]">
        <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
          Search action or target ID
          <input className="min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white shadow-inner shadow-black/10 outline-none transition placeholder:text-white/30 focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Action or UUID" />
        </label>
        <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
          Action
          <AdminSelect
            ariaLabel="Activity action"
            value={action}
            options={[
              { value: '', label: 'All actions' },
              ...actionOptions.map(([value, label]) => ({ value, label })),
            ]}
            onChange={(value) => { setAction(value); setPage(1) }}
          />
        </label>
        <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
          From (UTC)
          <input className="min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white outline-none transition focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" type="date" value={fromDate} max={throughDate || undefined} onChange={(event) => { setFromDate(event.target.value); setPage(1) }} />
        </label>
        <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
          Through (UTC)
          <input className="min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white outline-none transition focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" type="date" value={throughDate} min={fromDate || undefined} max={new Date().toISOString().slice(0, 10)} onChange={(event) => { setThroughDate(event.target.value); setPage(1) }} />
        </label>
      </div>

      <p className="mt-4 text-xs text-white/40">{total} logged event{total === 1 ? '' : 's'}</p>
      {error && <p className="mt-4 rounded-xl border border-red-400/25 bg-red-400/[.05] p-4 text-sm text-red-200" role="alert">{error}</p>}
      {loading ? (
        <p className="mt-5 rounded-2xl border border-white/10 bg-white/[.02] p-7 text-sm text-white/50" role="status">Loading audit events…</p>
      ) : error ? null : logs.length ? (
        <>
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[.02]">
            <ul className="divide-y divide-white/[.07]">
              {logs.map((log) => {
                const isExpanded = expanded === log.id
                return <li key={log.id}>
                  <button type="button" className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 p-4 text-left hover:bg-white/[.025] sm:px-5" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : log.id)}>
                    <span className={`w-20 rounded-full border px-2 py-1 text-center text-[9px] font-bold uppercase tracking-wider ${log.result === 'success' ? 'border-emerald-300/20 text-emerald-200' : log.result === 'pending' ? 'border-amber-200/20 text-amber-100' : 'border-red-300/20 text-red-200'}`}>{log.result}</span>
                    <span className="min-w-[150px] flex-1 text-sm font-semibold text-white/80">{log.action.replace(/\./g, ' ').replace(/_/g, ' ')}</span>
                    <span className="order-3 w-full text-xs text-white/40 sm:order-none sm:w-auto">{new Date(log.created_at).toLocaleString()}</span>
                    {isExpanded ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
                  </button>
                  {isExpanded && <div className="grid gap-3 bg-black/15 px-4 pb-4 sm:grid-cols-2 sm:px-5">
                    <Info label="Actor ID" value={log.actor_id} />
                    <Info label="Actor role" value={log.actor_role} />
                    <Info label="Target user/resource" value={log.target_user_id || 'Not applicable'} />
                    <Info label="Event ID" value={log.id} />
                    {Object.keys(log.metadata ?? {}).length > 0 && <div className="sm:col-span-2">
                      <p className="text-[9px] font-bold uppercase tracking-[.15em] text-white/35">Non-sensitive details</p>
                      <pre className="mt-1 overflow-x-auto rounded-lg border border-white/[.07] bg-black/20 p-3 text-xs text-white/60">{JSON.stringify(log.metadata, null, 2)}</pre>
                    </div>}
                  </div>}
                </li>
              })}
            </ul>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="text-xs text-white/45">Page {page} of {pages}</span>
            <div className="flex gap-2">
              <button type="button" className="min-h-10 rounded-full border border-white/15 bg-white/[.025] px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 transition hover:border-brand/35 hover:bg-brand/[.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-not-allowed disabled:opacity-40" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
              <button type="button" className="min-h-10 rounded-full border border-white/15 bg-white/[.025] px-4 text-xs font-bold uppercase tracking-[.1em] text-white/75 transition hover:border-brand/35 hover:bg-brand/[.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-not-allowed disabled:opacity-40" disabled={page >= pages} onClick={() => setPage((value) => value + 1)}>Next</button>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-white/15 bg-white/[.015] p-8 text-center">
          <ScrollText className="mx-auto text-white/35" size={25} aria-hidden="true" />
          <h2 className="mt-3 font-semibold">No activity records</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/45">No real events match this range. Historical activity is not invented or backfilled.</p>
        </div>
      )}
    </section>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return <div>
    <p className="text-[9px] font-bold uppercase tracking-[.15em] text-white/35">{label}</p>
    <p className="mt-1 break-all text-xs text-white/60">{value}</p>
  </div>
}
