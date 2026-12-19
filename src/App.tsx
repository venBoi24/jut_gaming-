import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './layouts/SiteLayout'

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const GamesPage = lazy(() => import('./pages/GamesPage').then((module) => ({ default: module.GamesPage })))
const GameplayPage = lazy(() =>
  import('./pages/GameplayPage').then((module) => ({ default: module.GameplayPage })),
)
const MapsModsPage = lazy(() =>
  import('./pages/MapsModsPage').then((module) => ({ default: module.MapsModsPage })),
)
const SetupPage = lazy(() => import('./pages/SetupPage').then((module) => ({ default: module.SetupPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })))
const PageFoundation = lazy(() =>
  import('./pages/PageFoundation').then((module) => ({ default: module.PageFoundation })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)
const ContactSupportPage = lazy(() =>
  import('./pages/ContactSupportPage').then((module) => ({ default: module.ContactSupportPage })),
)
const LegalDraftPage = lazy(() =>
  import('./pages/LegalDraftPage').then((module) => ({ default: module.LegalDraftPage })),
)

function App() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-ink px-5 pt-32 text-sm text-white/60"
          role="status"
          aria-live="polite"
        >
          Loading JUT GAMING…
        </div>
      }
    >
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/gameplay" element={<GameplayPage />} />
          <Route path="/maps-mods" element={<MapsModsPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route
            path="/store"
            element={
              <PageFoundation
                eyebrow="Gaming Store"
                title="Store"
                description="Confirmed racing equipment and gaming accessories will be presented here with verified prices and availability."
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/info/contact" element={<ContactSupportPage />} />
          <Route
            path="/info/privacy"
            element={
              <LegalDraftPage
                title="Privacy Policy"
                summary="A complete privacy notice has not been prepared or published. The notes below are planning scope only and do not claim that these information types are currently collected."
                sections={[
                  {
                    heading: 'Potential information categories',
                    body: 'If future site features introduce information handling, a published privacy notice will need to describe the actual categories involved, which may include:',
                    items: [
                      'Public gaming usernames and gaming account identifiers.',
                      'Links to public social profiles.',
                      'Contact information, if a contact feature is introduced later.',
                    ],
                  },
                  {
                    heading: 'Credential safety',
                    body: 'JUT GAMING must never request passwords, one-time codes (OTPs), or private login credentials for ordinary profile identification. Do not send them through a public social profile or other channel.',
                  },
                  {
                    heading: 'Current implementation',
                    body: 'Authentication, registration, account management, and personal-data collection features are not implemented in this application. This draft does not state any unconfirmed retention, hosting, analytics, or third-party practices.',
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
    </Suspense>
  )
}

export default App
