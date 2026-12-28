import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { BarChart3, Eye, Users, Workflow } from 'lucide-react'
import { AdminSelect } from './AdminSelect'
import { isAdminPermissionError } from '../../lib/admin'
import { supabase } from '../../lib/supabase'

type Preset = 'today' | '7d' | '30d' | 'month' | 'custom'
type TrendPoint = { date: string; pageViews: number }
type Breakdown = { section?: string; device?: string; source?: string; pageViews: number }
type TopPage = { pagePath: string; section: string; contentId: string | null; pageViews: number }
type AnalyticsReport = {
  pageViews: number
  uniqueVisitors: number
  sessions: number
  trend: TrendPoint[]
  sectionPerformance: Breakdown[]
  topPages: TopPage[]
  devices: Breakdown[]
  sources: Breakdown[]
}

type AnalyticsEvent = {
  visitor_id: string
  session_id: string
  page_path: string
  section: string
  content_id: string | null
  device: string
  source: string
  occurred_at: string
}

class AnalyticsRangeTooLargeError extends Error {
  constructor() {
    super('This range contains more events than the Admin browser report can safely aggregate. Narrow the date range.')
  }
}

const todayUtc = () => new Date().toISOString().slice(0, 10)
const panelClass = 'rounded-2xl border border-white/10 bg-white/[.025] p-5 sm:p-6'
const excludedQaEventIds = [
  'ed9bbf24-a7ca-48b9-813e-e5bed0308716',
  '06956bc3-e9ae-4063-928b-32298c48ba73',
] as const
const analyticsPageSize = 1000
const analyticsMaxEvents = 50_000
const sectionLabels: Record<string, string> = {
  home: 'Home',
  games: 'Games',
  setup: 'Setup',
  store: 'Store',
  gameplay: 'Gameplay',
}

function selectedRange(
  preset: Preset,
  startDate: string,
  endDate: string,
): { from: Date; to: Date } | null {
  const now = new Date()
  const to = new Date(now)
  const from = new Date(now)

  if (preset === 'today') {
    from.setUTCHours(0, 0, 0, 0)
  } else if (preset === '7d') {
    from.setUTCDate(from.getUTCDate() - 6)
    from.setUTCHours(0, 0, 0, 0)
  } else if (preset === '30d') {
    from.setUTCDate(from.getUTCDate() - 29)
    from.setUTCHours(0, 0, 0, 0)
  } else if (preset === 'month') {
    from.setUTCDate(1)
    from.setUTCHours(0, 0, 0, 0)
  } else {
    if (!startDate || !endDate || startDate > endDate) return null
    const start = new Date(`${startDate}T00:00:00.000Z`)
    const end = new Date(`${endDate}T00:00:00.000Z`)
    if (Number.isNaN(start.valueOf()) || Number.isNaN(end.valueOf())) return null
    end.setUTCDate(end.getUTCDate() + 1)
    const to = end > now ? now : end
    if (to.valueOf() - start.valueOf() > 366 * 24 * 60 * 60 * 1000) return null
    return { from: start, to }
  }

  return { from, to }
}

async function readAnalyticsEvents(range: { from: Date; to: Date }): Promise<AnalyticsEvent[]> {
  const events: AnalyticsEvent[] = []
  const excludedIds = `(${excludedQaEventIds.join(',')})`

  for (let offset = 0; ; offset += analyticsPageSize) {
    const { data, error } = await supabase
      .from('analytics_events')
      .select('visitor_id,session_id,page_path,section,content_id,device,source,occurred_at')
      .gte('occurred_at', range.from.toISOString())
      .lt('occurred_at', range.to.toISOString())
      .not('id', 'in', excludedIds)
      .order('occurred_at', { ascending: true })
      .order('id', { ascending: true })
      .range(offset, offset + analyticsPageSize - 1)

    if (error) throw error

    const page = (data ?? []) as AnalyticsEvent[]
    events.push(...page)
    if (events.length > analyticsMaxEvents) throw new AnalyticsRangeTooLargeError()
    if (page.length < analyticsPageSize) return events
  }
}

function buildAnalyticsReport(
  events: AnalyticsEvent[],
  range: { from: Date; to: Date },
): AnalyticsReport {
  const sections = new Map<string, number>()
  const devices = new Map<string, number>()
  const sources = new Map<string, number>()
  const trend = new Map<string, number>()
  const pages = new Map<string, TopPage>()
  const visitors = new Set<string>()
  const sessions = new Set<string>()

  for (const event of events) {
    visitors.add(event.visitor_id)
    sessions.add(event.session_id)
    sections.set(event.section, (sections.get(event.section) ?? 0) + 1)
    devices.set(event.device, (devices.get(event.device) ?? 0) + 1)
    sources.set(event.source, (sources.get(event.source) ?? 0) + 1)

    const date = new Date(event.occurred_at).toISOString().slice(0, 10)
    trend.set(date, (trend.get(date) ?? 0) + 1)

    const pageKey = JSON.stringify([event.page_path, event.section, event.content_id])
    const existingPage = pages.get(pageKey)
    if (existingPage) existingPage.pageViews += 1
    else {
      pages.set(pageKey, {
        pagePath: event.page_path,
        section: event.section,
        contentId: event.content_id,
        pageViews: 1,
      })
    }
  }

  const trendPoints: TrendPoint[] = []
  const day = new Date(Date.UTC(
    range.from.getUTCFullYear(),
    range.from.getUTCMonth(),
    range.from.getUTCDate(),
  ))
  while (day < range.to) {
    const date = day.toISOString().slice(0, 10)
    trendPoints.push({ date, pageViews: trend.get(date) ?? 0 })
    day.setUTCDate(day.getUTCDate() + 1)
  }

  const sectionOrder = ['home', 'games', 'setup', 'store', 'gameplay', 'other']
  const sectionPerformance = sectionOrder.map((section) => ({
    section,
    pageViews: sections.get(section) ?? 0,
  }))
  for (const section of sections.keys()) {
    if (!sectionOrder.includes(section)) {
      sectionPerformance.push({ section, pageViews: sections.get(section) ?? 0 })
    }
  }

  return {
    pageViews: events.length,
    uniqueVisitors: visitors.size,
    sessions: sessions.size,
    trend: trendPoints,
    sectionPerformance,
    topPages: [...pages.values()]
      .sort((left, right) => right.pageViews - left.pageViews || left.pagePath.localeCompare(right.pagePath))
      .slice(0, 10),
    devices: [...devices.entries()]
      .map(([device, pageViews]) => ({ device, pageViews })),
    sources: [...sources.entries()]
      .map(([source, pageViews]) => ({ source, pageViews })),
  }
}

function numberLabel(value: number): string {
  return new Intl.NumberFormat().format(value)
}

function safePageHref(pagePath: string): string | null {
  if (!pagePath.startsWith('/') || pagePath.startsWith('//') || pagePath.includes('\\')) return null
  const target = new URL(pagePath, window.location.origin)
  return target.origin === window.location.origin
    ? `${target.pathname}${target.search}${target.hash}`
    : null
}

export function WebsiteAnalytics({ preview = false }: { preview?: boolean }) {
  return import.meta.env.DEV && preview ? <AnalyticsPreview /> : <LiveWebsiteAnalytics />
}

function AnalyticsPreview() {
  return <section aria-labelledby="website-analytics-heading">
    <header className="border-b border-white/10 pb-6">
      <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / Measurement</p>
      <h1 id="website-analytics-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">Website analytics</h1>
      <p className="mt-2 text-sm text-amber-100/75">Development preview — all values below are synthetic and are not Supabase analytics.</p>
    </header>
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <Metric label="Synthetic page views" value={1284} icon={<Eye size={17} />} />
      <Metric label="Synthetic visitors" value={763} icon={<Users size={17} />} />
      <Metric label="Synthetic sessions" value={891} icon={<Workflow size={17} />} />
    </div>
    <div className="mt-5 grid gap-4 xl:grid-cols-3">
      <Breakdown title="Synthetic sections" rows={[{ section: 'home', pageViews: 340 }, { section: 'games', pageViews: 290 }, { section: 'setup', pageViews: 210 }, { section: 'store', pageViews: 260 }, { section: 'gameplay', pageViews: 184 }]} labelKey="section" labels={sectionLabels} />
      <Breakdown title="Synthetic devices" rows={[{ device: 'desktop', pageViews: 690 }, { device: 'mobile', pageViews: 480 }, { device: 'tablet', pageViews: 114 }]} labelKey="device" />
      <Breakdown title="Synthetic sources" rows={[{ source: 'search', pageViews: 480 }, { source: 'social', pageViews: 390 }, { source: 'referral', pageViews: 210 }, { source: 'unattributed', pageViews: 204 }]} labelKey="source" />
    </div>
  </section>
}

function LiveWebsiteAnalytics() {
  const [preset, setPreset] = useState<Preset>('7d')
  const [startDate, setStartDate] = useState(() => {
    const date = new Date()
    date.setUTCDate(date.getUTCDate() - 6)
    return date.toISOString().slice(0, 10)
  })
  const [endDate, setEndDate] = useState(todayUtc)
  const [report, setReport] = useState<AnalyticsReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const range = useMemo(
    () => selectedRange(preset, startDate, endDate),
    [preset, startDate, endDate],
  )

  useEffect(() => {
    if (!range || range.from >= range.to) {
      setError('Choose a valid date range of no more than 366 days.')
      setLoading(false)
      setReport(null)
      return
    }

    let active = true
    setLoading(true)
    setError('')
    void readAnalyticsEvents(range).then((events) => {
      if (!active) return
      setReport(buildAnalyticsReport(events, range))
    }).catch((reportError: unknown) => {
      if (!active) return
      setReport(null)
      setError(reportError instanceof AnalyticsRangeTooLargeError
        ? reportError.message
        : isAdminPermissionError(reportError)
          ? 'Your Admin permission is no longer active. Sign in again or contact the project owner.'
          : 'Analytics are unavailable. Confirm the Admin data migration is applied and the service is reachable.')
    }).finally(() => {
      if (active) setLoading(false)
    })

    return () => { active = false }
  }, [range])

  const hasEvents = Boolean(report?.pageViews)
  const trendMax = Math.max(1, ...(report?.trend.map((point) => point.pageViews) ?? []))
  const trendPoints = report?.trend.map((point, index) => {
    const denominator = Math.max(1, report.trend.length - 1)
    const x = 8 + (index / denominator) * 284
    const y = 72 - (point.pageViews / trendMax) * 58
    return `${x},${y}`
  }).join(' ') ?? ''

  return (
    <section aria-labelledby="website-analytics-heading">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.24em] text-brand">Admin / Measurement</p>
          <h1 id="website-analytics-heading" className="display-type mt-2 text-4xl uppercase sm:text-5xl">Website analytics</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">Real page-view events from public website routes. Two identified QA-generated events are excluded by exact event IDs; the original records remain unchanged.</p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[.14em] text-white/40">Date boundaries: UTC</span>
      </header>
      <details className="mt-4 rounded-xl border border-white/10 bg-white/[.02] p-3 text-xs text-white/50">
        <summary className="cursor-pointer font-semibold text-white/65">Data integrity exclusions (2)</summary>
        <p className="mt-2 break-all leading-5">Only these two event IDs are excluded: {excludedQaEventIds.join(', ')}. No timestamp-based range is excluded.</p>
      </details>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
          Range
          <AdminSelect
            ariaLabel="Analytics date range"
            value={preset}
            options={[
              { value: 'today', label: 'Today' },
              { value: '7d', label: 'Last 7 days' },
              { value: '30d', label: 'Last 30 days' },
              { value: 'month', label: 'This month' },
              { value: 'custom', label: 'Custom dates' },
            ]}
            onChange={(value) => setPreset(value as Preset)}
          />
        </label>
        {preset === 'custom' && <>
          <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
            From
            <input className="min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white outline-none transition focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" type="date" value={startDate} max={endDate} onChange={(event) => setStartDate(event.target.value)} />
          </label>
          <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
            Through
            <input className="min-h-11 rounded-2xl border border-white/10 bg-white/[.035] px-3 text-sm text-white outline-none transition focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40" type="date" value={endDate} min={startDate} max={todayUtc()} onChange={(event) => setEndDate(event.target.value)} />
          </label>
        </>}
      </div>

      {error && <p className="mt-5 rounded-xl border border-red-400/25 bg-red-400/[.05] p-4 text-sm text-red-200" role="alert">{error}</p>}
      {loading ? (
        <div className={`${panelClass} mt-6 text-sm text-white/50`} role="status">Loading verified event aggregates…</div>
      ) : error ? null : report && !hasEvents ? (
        <div className={`${panelClass} mt-6 text-center`}>
          <BarChart3 className="mx-auto text-white/35" size={26} aria-hidden="true" />
          <h2 className="mt-3 font-semibold">No qualifying analytics events in this range</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/50">Only recorded page views are shown. No historical events are fabricated or backfilled.</p>
        </div>
      ) : report ? (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Metric label="Total page views" value={report.pageViews} icon={<Eye size={17} />} />
            <Metric label="Unique visitors*" value={report.uniqueVisitors} icon={<Users size={17} />} />
            <Metric label="Sessions" value={report.sessions} icon={<Workflow size={17} />} />
          </div>
          <p className="mt-3 text-xs leading-5 text-white/40">* Distinct random browser IDs stored in sessionStorage; this is an approximate browser/tab count, not a count of people. Average session duration and bounce rate are omitted because reliable engagement timing is not collected.</p>

          <div className="mt-5 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <section className={panelClass}>
              <h2 className="display-type text-2xl uppercase">Traffic trend</h2>
              <p className="mt-1 text-xs text-white/40">Page views by UTC day</p>
              {report.trend.length ? (
                <figure className="mt-5">
                  <svg viewBox="0 0 300 82" role="img" aria-label="Page view trend across the selected date range" className="h-44 w-full overflow-visible">
                    <path d="M8 72H292M8 43H292M8 14H292" stroke="rgba(255,255,255,.09)" strokeWidth="1" />
                    {report.trend.some((point) => point.pageViews > 0) && <polyline points={trendPoints} fill="none" stroke="#EE3E37" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />}
                    {report.trend.map((point, index) => {
                      const denominator = Math.max(1, report.trend.length - 1)
                      const x = 8 + (index / denominator) * 284
                      return <circle key={point.date} cx={x} cy={72 - (point.pageViews / trendMax) * 58} r="2.5" fill="#FAFAF8" />
                    })}
                  </svg>
                  <figcaption className="flex justify-between text-[10px] text-white/35">
                    <span>{report.trend[0]?.date}</span>
                    <span>{report.trend[report.trend.length - 1]?.date}</span>
                  </figcaption>
                </figure>
              ) : <p className="mt-6 text-sm text-white/45">No trend points are available.</p>}
            </section>
            <Breakdown title="Website sections" rows={report.sectionPerformance} labelKey="section" labels={sectionLabels} />
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <section className={panelClass}>
              <h2 className="display-type text-2xl uppercase">Top pages and content</h2>
              <p className="mt-1 text-xs text-white/40">Up to 10 routes, grouped by real page path.</p>
              {report.topPages.length ? (
                <ol className="mt-5 divide-y divide-white/[.07]">
                  {report.topPages.map((page, index) => {
                    const pageHref = safePageHref(page.pagePath)
                    return <li key={`${page.pagePath}:${page.contentId ?? ''}`} className="flex items-center gap-3 py-3">
                      <span className="w-6 text-xs font-bold text-white/30">{String(index + 1).padStart(2, '0')}</span>
                      <div className="min-w-0 flex-1">
                        {pageHref
                          ? <a className="block truncate text-sm font-medium text-white/80 hover:text-brand" href={pageHref} target="_blank" rel="noreferrer">{page.pagePath}</a>
                          : <span className="block truncate text-sm font-medium text-white/80">{page.pagePath}</span>}
                        <p className="mt-1 truncate text-[10px] uppercase tracking-wider text-white/35">{sectionLabels[page.section] ?? 'Other'}{page.contentId ? ` / ${page.contentId}` : ''}</p>
                      </div>
                      <span className="text-sm tabular-nums text-white/65">{numberLabel(page.pageViews)}</span>
                    </li>
                  })}
                </ol>
              ) : <p className="mt-5 text-sm text-white/45">No page data is available in this range.</p>}
            </section>
            <div className="grid gap-4 sm:grid-cols-2">
              <Breakdown title="Devices" rows={report.devices} labelKey="device" />
              <Breakdown title="Traffic sources" rows={report.sources} labelKey="source" />
            </div>
          </div>
        </>
      ) : null}
    </section>
  )
}

function Metric({ label, value, icon }: { label: string; value: number; icon: ReactNode }) {
  return <article className="rounded-2xl border border-white/10 bg-white/[.025] p-5">
    <div className="flex items-center justify-between text-white/40">
      <p className="text-[10px] font-bold uppercase tracking-[.16em]">{label}</p>
      {icon}
    </div>
    <p className="display-type mt-3 text-4xl tabular-nums">{numberLabel(value)}</p>
  </article>
}

function Breakdown({
  title,
  rows,
  labelKey,
  labels = {},
}: {
  title: string
  rows: Breakdown[]
  labelKey: 'section' | 'device' | 'source'
  labels?: Record<string, string>
}) {
  const total = rows.reduce((sum, row) => sum + row.pageViews, 0)
  return <section className={panelClass}>
    <h2 className="display-type text-2xl uppercase">{title}</h2>
    {rows.length ? (
      <ul className="mt-5 grid gap-4">
        {rows.map((row) => {
          const key = row[labelKey] ?? 'unknown'
          const percentage = total ? (row.pageViews / total) * 100 : 0
          return <li key={key}>
            <div className="flex justify-between gap-3 text-xs">
              <span className="capitalize text-white/60">{labels[key] ?? key.replace(/_/g, ' ')}</span>
              <span className="tabular-nums text-white/75">{numberLabel(row.pageViews)} <span className="text-white/35">({percentage.toFixed(1)}%)</span></span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[.08]">
              <span className="block h-full rounded-full bg-brand" style={{ width: `${percentage}%` }} />
            </div>
          </li>
        })}
      </ul>
    ) : <p className="mt-5 text-sm text-white/45">No breakdown data is available.</p>}
  </section>
}
