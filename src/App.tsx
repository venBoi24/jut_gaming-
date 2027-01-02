import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AppLaunchIntro } from './components/ui/AppLaunchIntro'
import { homeHeroMedia, homeHeroSlideshowMedia } from './data/heroMedia'
import { SiteLayout } from './layouts/SiteLayout'
import { checkAdminAccess } from './lib/admin'
import { AdminAuthorizationProvider } from './lib/admin-auth'
import { AuthProvider, useAuth } from './lib/auth'

const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((module) => ({ default: module.AdminDashboardPage })),
)
const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const GamesPage = lazy(() => import('./pages/GamesPage').then((module) => ({ default: module.GamesPage })))
const GameDetailPage = lazy(() =>
  import('./pages/GameDetailPage').then((module) => ({ default: module.GameDetailPage })),
)
const GameplayPage = lazy(() =>
  import('./pages/GameplayPage').then((module) => ({ default: module.GameplayPage })),
)
const MapsModsPage = lazy(() =>
  import('./pages/MapsModsPage').then((module) => ({ default: module.MapsModsPage })),
)
const EldoradoPage = lazy(() =>
  import('./pages/MapsModsPage').then((module) => ({ default: module.EldoradoPage })),
)
const SetupPage = lazy(() => import('./pages/SetupPage').then((module) => ({ default: module.SetupPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })))
const StorePage = lazy(() => import('./pages/StorePage').then((module) => ({ default: module.StorePage })))
const StoreCategoryPage = lazy(() => import('./pages/StorePage').then((module) => ({ default: module.StoreCategoryPage })))
const StoreProductPage = lazy(() => import('./pages/StoreProductPage').then((module) => ({ default: module.StoreProductPage })))
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)
const ContactSupportPage = lazy(() =>
  import('./pages/ContactSupportPage').then((module) => ({ default: module.ContactSupportPage })),
)
const LegalDraftPage = lazy(() =>
  import('./pages/LegalDraftPage').then((module) => ({ default: module.LegalDraftPage })),
)
const SignUpPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.SignUpPage })))
const SignInPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.SignInPage })))
const ForgotPasswordPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.ForgotPasswordPage })))
const ResetPasswordPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.ResetPasswordPage })))
const AccountPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.AccountPage })))
const AccountSettingsPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.AccountSettingsPage })))
const AuthCallbackPage = lazy(() => import('./pages/AuthPages').then((module) => ({ default: module.AuthCallbackPage })))
const AdminAccountSetupPage = lazy(() =>
  import('./pages/AdminAccountSetupPage').then((module) => ({ default: module.AdminAccountSetupPage })),
)

function AdminRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <AdminRouteLoading />
  if (!user) {
    const returnTo = `${location.pathname}${location.search}`
    return <Navigate to={`/sign-in?returnTo=${encodeURIComponent(returnTo)}`} replace />
  }
  if (user.app_metadata?.role !== 'admin') return <Navigate to="/" replace />
  return <AdminAuthorizationProvider>
    <Suspense fallback={<AdminDashboardLoading />}>
      <AdminDashboardPage />
    </Suspense>
  </AdminAuthorizationProvider>
}

function AdminRouteLoading() {
  return <main className="min-h-screen bg-[#0b0c10] text-white" role="status" aria-live="polite">
    <div className="flex min-h-[72px] items-center justify-between border-b border-white/[.08] px-5 sm:px-8">
      <span className="text-xs font-black tracking-[.12em]">JUT GAMING <span className="ml-2 text-[9px] font-bold uppercase tracking-[.18em] text-white/35">Admin</span></span>
      <span className="h-8 w-28 animate-pulse rounded-full bg-white/[.05]" />
    </div>
    <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8">
      <p className="flex items-center gap-2 text-xs text-white/45"><span className="h-2 w-2 animate-pulse rounded-full bg-brand" /> Restoring your secure session…</p>
      <div className="mt-7 h-10 max-w-sm animate-pulse rounded-xl bg-white/[.04]" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <span className="h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02]" />
        <span className="hidden h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02] sm:block" />
        <span className="hidden h-28 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02] lg:block" />
      </div>
    </div>
  </main>
}

function AdminDashboardLoading() {
  return <main className="min-h-screen bg-[#0b0c10] px-4 py-6 text-white sm:px-7 lg:pl-[280px]" role="status" aria-live="polite">
    <p className="flex items-center gap-2 text-xs text-white/45"><span className="h-2 w-2 animate-pulse rounded-full bg-brand" /> Opening Admin workspace…</p>
    <div className="mt-7 h-10 max-w-sm animate-pulse rounded-xl bg-white/[.04]" />
    <div className="mt-6 h-48 animate-pulse rounded-2xl border border-white/[.06] bg-white/[.02]" />
  </main>
}

function AdminAccessDeniedPage() {
  const { user, loading } = useAuth()
  if (loading) return <AdminRouteLoading />
  if (user?.app_metadata?.role !== 'admin') return <Navigate to="/" replace />
  return <main className="grid min-h-screen place-items-center bg-[#0b0c10] px-4 py-10 text-white">
    <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#15151e]/90 p-6 shadow-2xl sm:p-9">
      <p className="text-[9px] font-bold uppercase tracking-[.22em] text-brand">Restricted workspace</p>
      <h1 className="display-type mt-2 text-4xl uppercase">Admin access unavailable</h1>
      <p className="mt-4 text-sm leading-6 text-white/55">The server did not authorize this account for the Admin Dashboard. Access may have been revoked or the account may be suspended. No protected dashboard data is being displayed.</p>
      <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-xs font-bold uppercase tracking-[.12em] hover:border-white/40">Return to JUT GAMING</Link>
    </section>
  </main>
}

function AdminPreviewRoute() {
  return import.meta.env.DEV && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? <Suspense fallback={<AdminDashboardLoading />}><AdminDashboardPage preview /></Suspense>
    : <Navigate to="/" replace />
}

function shouldShowLaunchIntro(pathname: string): boolean {
  return !pathname.startsWith('/admin')
    && !pathname.startsWith('/auth/')
    && !pathname.startsWith('/account')
    && !['/sign-in', '/sign-up', '/forgot-password', '/reset-password'].includes(pathname)
}

function PendingAdminSetupRedirect() {
  const { user, loading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (
      loading
      || location.pathname !== '/'
      || user?.app_metadata?.admin_invitation_pending !== true
    ) return
    let active = true
    checkAdminAccess()
      .then((access) => {
        if (!active || access === 'authorized') return
        navigate('/auth/admin-setup', { replace: true })
      })
      .catch((error: unknown) => {
        if (!active) return
        console.error('Pending Admin authorization could not be checked.', error)
        navigate('/auth/admin-setup', { replace: true })
      })
    return () => { active = false }
  }, [loading, location.pathname, navigate, user?.app_metadata?.admin_invitation_pending, user?.id])

  return null
}

function App() {
  const location = useLocation()
  const [introVisible, setIntroVisible] = useState(() => shouldShowLaunchIntro(location.pathname))
  const appContentRef = useRef<HTMLDivElement>(null)
  const completeIntro = useCallback(() => setIntroVisible(false), [])

  useLayoutEffect(() => {
    const heroImage = location.pathname === '/'
      ? window.matchMedia('(max-width: 767px)').matches
        ? homeHeroSlideshowMedia.mobile[0]
        : window.matchMedia('(max-width: 1023px)').matches
          ? homeHeroMedia.src.replace(/\.png$/i, '.webp')
          : homeHeroSlideshowMedia.desktop[0]
      : location.pathname === '/about'
        ? '/images/about/jut%20driver.png'
        : location.pathname === '/maps-mods'
          ? window.matchMedia('(max-width: 767px)').matches
            ? '/images/maps&mods/optimized/eldorado-mobile.webp'
            : '/images/maps&mods/optimized/eldorado-desktop.webp'
          : undefined
    const existingPreload = document.head.querySelector<HTMLLinkElement>('link[data-route-image-preload]')

    if (!heroImage) {
      existingPreload?.remove()
      return
    }

    const preload = existingPreload ?? document.createElement('link')
    preload.rel = 'preload'
    preload.as = 'image'
    preload.type = 'image/webp'
    preload.fetchPriority = 'high'
    preload.href = heroImage
    if (!existingPreload) {
      preload.dataset.routeImagePreload = ''
      document.head.append(preload)
    }
  }, [location.pathname])

  useEffect(() => {
    if (!shouldShowLaunchIntro(location.pathname)) setIntroVisible(false)
  }, [location.pathname])

  useEffect(() => {
    appContentRef.current?.toggleAttribute('inert', introVisible)
  }, [introVisible])

  return (
    <AuthProvider>
    <>
      <PendingAdminSetupRedirect />
      {introVisible && <AppLaunchIntro onComplete={completeIntro} />}
      <div ref={appContentRef} aria-hidden={introVisible}>
        <Routes>
          <Route path="/admin-access-denied" element={<AdminAccessDeniedPage />} />
          <Route path="/admin-preview/*" element={<AdminPreviewRoute />} />
          <Route path="/admin/*" element={<AdminRoute />} />
          <Route element={<SiteLayout />}>
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/account" element={<Navigate to="/account/profile" replace />} />
        <Route path="/account/profile" element={<AccountPage />} />
        <Route path="/account/settings" element={<AccountSettingsPage />} />
        <Route path="/account/security" element={<Navigate to="/account/settings" replace />} />
        <Route path="/auth/callback" element={<AuthCallbackPage />} />
        <Route path="/auth/admin-setup" element={<AdminAccountSetupPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:slug" element={<GameDetailPage />} />
        <Route path="/gameplay" element={<GameplayPage />} />
        <Route path="/maps-mods" element={<MapsModsPage />} />
        <Route path="/maps-mods/eldorado" element={<EldoradoPage />} />
        <Route path="/setup" element={<SetupPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/store/product/:id" element={<StoreProductPage />} />
        <Route path="/store/:category" element={<StoreCategoryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/info/contact" element={<ContactSupportPage />} />
        <Route
          path="/info/privacy"
          element={
            <LegalDraftPage
              title="Privacy Notice"
              summary="This notice describes the account, profile, security-log, and public-page analytics processing implemented by JUT GAMING. It is based on the current application and Supabase configuration; provider-side log retention and jurisdiction-specific legal requirements are not asserted here."
              draft={false}
              sections={[
                {
                  heading: 'Why data is processed',
                  body: 'Account and profile information is used to provide sign-in, profile, protected-content, and account-security features. Public-page events are used to understand which public routes are viewed and to report aggregate traffic. Security and audit events support account protection and Admin accountability.',
                },
                {
                  heading: 'Account and profile information',
                  body: 'Supabase Auth processes account email, password authentication, and session information. The application sends passwords to Supabase Auth; it does not put passwords in profile records or Admin activity logs. A profile may contain the name, username, and avatar path supplied by the account holder. Supabase Auth also provides registration and last-sign-in timestamps to the private Admin interface.',
                },
                {
                  heading: 'Public-page analytics',
                  body: 'Page-view tracking is currently paused, so browsing the website does not record new analytics events or create analytics identifiers. Events recorded before the pause were sent only for allowlisted public website routes after a server-verified Cloudflare Turnstile challenge. Each event contains a route path without query parameters, route section and content identifier, a random visitor UUID, a session UUID, a coarse device category, a referrer-derived source category, and server-generated timestamps. Repeated views of the same path within a session and minute are recorded as one event. The visitor and session identifiers were held in browser sessionStorage. Raw referrer URLs, account/profile fields, passwords, and authentication tokens are not included in analytics_events.',
                },
                {
                  heading: 'Analytics retention and preserved QA records',
                  body: 'Analytics event records older than 90 days are automatically removed by a daily database job. Two identified historical QA events are excluded from Admin analytics and retained by owner instruction as exceptions to that cleanup. No historical analytics are generated or backfilled. Account, profile, media, and Admin activity records do not have this 90-day analytics cleanup applied; their separate retention periods have not been configured in the application.',
                },
                {
                  heading: 'Security and activity records',
                  body: 'Trusted backend operations and a database registration trigger record audit events such as registration, Admin sessions, and account-status changes. These records contain actor and target IDs, action, result, timestamp, and limited operation metadata. Row-level security restricts audit-log reads to the configured Admin. The website does not provide a self-service account export or permanent account-deletion workflow.',
                },
                {
                  heading: 'Services and processing location',
                  body: 'Supabase provides this project’s Auth, PostgreSQL, Storage, and Edge Function services. The Supabase project region is eu-west-1. Vercel hosts and delivers the website. Cloudflare Turnstile provides an anti-abuse challenge on the sign-up, sign-in and account email forms and processes challenge-related browser and network signals; the application sends its short-lived response token to Supabase for verification and does not store it. Supabase Edge Function logs can include request network metadata, including client IP information; those operational logs are separate from analytics_events. Vercel request-log fields and retention, the configured Auth email-delivery provider, and their processing regions have not been independently verified by this application audit.',
                },
                {
                  heading: 'Browser storage and contact',
                  body: 'Supabase Auth stores session state in browser sessionStorage, so a sign-in belongs to one tab and normally ends when that tab is closed. Browser session restore or duplicating a tab can carry it over. During registration, a temporary account identifier and time are kept in the original tab, and a confirmation marker is stored in localStorage so the tab can offer sign-in after email verification. These markers contain no passwords or session tokens and expire after 24 hours; expired markers are removed when next checked. The website does not set an analytics cookie. The Contact page currently lists a public TikTok profile as the only verified contact channel. There is no dedicated privacy email or secure data-request form, and TikTok messaging availability is controlled by that platform. Do not send passwords, one-time codes, or sensitive identity documents through social media.',
                },
                {
                  heading: 'Requests and notice scope',
                  body: 'The account/data request page describes the current request workflow; automated export, deletion, and privacy-request processing are not implemented. This notice states the technical purposes and data flows visible in the application. It does not assert a jurisdiction-specific legal basis, certification, or provider practice that has not been verified.',
                },
              ]}
            />
          }
        />
        <Route
          path="/info/terms"
          element={
            <LegalDraftPage
              title="Terms of Service"
              summary="Terms of Service text has not been prepared or published. This route is a clearly marked placeholder and does not establish terms for using the website."
            />
          }
        />
        <Route
          path="/info/cookies"
          element={
            <LegalDraftPage
              title="Cookie Policy"
              summary="Cookie policy text has not been prepared or published. This placeholder does not make claims about unverified browser, hosting, or third-party practices."
            />
          }
        />
        <Route
          path="/info/account-data"
          element={
            <LegalDraftPage
              title="Account & Data Requests"
              summary="Account registration and a data-request submission or processing system are not implemented. This page does not accept or process requests."
              sections={[
                {
                  heading: 'Current status',
                  body: 'There is no account system or dedicated account/data request channel in this application. For general questions, use the Contact / General Support page; it lists only the verified public channel currently available in the project.',
                },
                {
                  heading: 'Do not share credentials',
                  body: 'Never provide passwords, one-time codes (OTPs), or private login credentials to identify a public profile or ask a question.',
                },
              ]}
            />
          }
        />
        <Route
          path="/info/copyright"
          element={
            <LegalDraftPage
              title="Copyright / DMCA"
              summary="A copyright notice and formal DMCA/report-processing procedure have not been prepared or published. No submission form or dedicated reporting inbox is configured."
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </div>
    </>
    </AuthProvider>
  )
}

export default App
