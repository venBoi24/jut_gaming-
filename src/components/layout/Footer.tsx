import {
  ExternalLink,
  Instagram,
  MessageCircle,
  Music2,
  X as XIcon,
  Youtube,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About JUT', to: '/about' },
  { label: 'Games', to: '/games' },
  { label: 'Gameplay', to: '/gameplay' },
  { label: 'ETS2 Maps & Mods', to: '/maps-mods' },
  { label: 'Gaming Setup', to: '/setup' },
  { label: 'Gaming Store', to: '/store' },
  { label: 'Contact', to: '/contact' },
]

const supportLinks = [
  { label: 'Contact / General Support', to: '/info/contact' },
  { label: 'Privacy Policy', to: '/info/privacy' },
  { label: 'Terms of Service', to: '/info/terms' },
  { label: 'Cookie Policy', to: '/info/cookies' },
  { label: 'Account & Data Requests', to: '/info/account-data' },
  { label: 'Copyright / DMCA', to: '/info/copyright' },
]

const unavailableSocials = [
  { label: 'YouTube', Icon: Youtube },
  { label: 'Instagram', Icon: Instagram },
  { label: 'X', Icon: XIcon },
]

const mobileFooterLinkClass =
  'flex min-h-11 items-center rounded-lg px-2 py-2 text-[11px] font-medium leading-snug text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none sm:px-3 sm:text-sm'

function DesktopFooter() {
  return (
    <footer className="site-footer site-footer--desktop relative isolate overflow-hidden border-t border-white/10">
      <div className="relative z-10 mx-auto grid max-w-[1320px] gap-4 px-5 py-8 md:grid-cols-2 md:py-10 xl:grid-cols-[0.95fr_1.35fr_0.95fr] xl:px-8">
        <section
          aria-labelledby="desktop-footer-brand-heading"
          className="site-footer__panel flex flex-col p-6 sm:p-7"
        >
          <div className="flex items-center gap-4">
            <img
              src="/branding/JUT%20Gaming%20Logo.png"
              alt="JUT GAMING emblem"
              width="1254"
              height="1254"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div>
              <h2
                id="desktop-footer-brand-heading"
                className="display-type text-xl uppercase tracking-[0.1em] text-white sm:text-2xl"
              >
                JUT GAMING
              </h2>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/50">
                RACING <span className="text-brand">•</span> SIMULATION{' '}
                <span className="text-brand">•</span> GAMEPLAY <span className="text-brand">•</span>{' '}
                SETUP
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-6 text-white/55">
            Racing, simulation and gameplay from the JUT GAMING creator portfolio.
          </p>
          <p className="mt-8 text-xs leading-5 text-white/40">
            Copyright questions can be raised through the existing support channels.
          </p>
          <p className="mt-auto pt-6 text-xs text-white/45">
            © 2026 JUT GAMING. ALL RIGHTS RESERVED.
          </p>
        </section>

        <section className="site-footer__panel p-6 sm:p-7">
          <nav aria-labelledby="desktop-footer-explore-heading">
            <h2
              id="desktop-footer-explore-heading"
              className="text-[11px] font-black uppercase tracking-[0.2em] text-white/75"
            >
              Explore
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-9 items-center rounded-lg border border-white/[0.06] bg-white/[0.035] px-3 text-xs font-medium text-white/70 transition-colors hover:border-white/15 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-labelledby="desktop-footer-support-heading"
            className="mt-6 border-t border-white/10 pt-5"
          >
            <h2
              id="desktop-footer-support-heading"
              className="text-[10px] font-black uppercase tracking-[0.18em] text-white/55"
            >
              Support &amp; Legal
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1">
              {supportLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex min-h-9 items-center rounded-md text-xs text-white/55 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section
          aria-labelledby="desktop-footer-community-heading"
          className="site-footer__panel p-6 sm:p-7 md:col-span-2 xl:col-span-1"
        >
          <h2
            id="desktop-footer-community-heading"
            className="text-[11px] font-black uppercase tracking-[0.2em] text-white/75"
          >
            Community Channels
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/50">
            Follow the verified JUT GAMING profile.
          </p>
          <ul className="mt-5 grid gap-2">
            <li>
              <a
                href="https://www.tiktok.com/@jutshotit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit verified JUT GAMING TikTok profile (opens in a new tab)"
                className="site-footer__channel site-footer__channel--verified"
              >
                <Music2 size={18} aria-hidden="true" />
                <span className="flex-1 text-sm font-semibold">TikTok</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </li>
            {unavailableSocials.map(({ label, Icon }) => (
              <li key={label}>
                <div
                  role="img"
                  aria-label={`${label}: not linked; no verified JUT GAMING profile`}
                  className="site-footer__channel text-white/45"
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="flex-1 text-sm font-medium">{label}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">
                    Not linked
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-white/40">
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp community · Coming soon
          </p>
        </section>
      </div>
    </footer>
  )
}

function MobileFooter() {
  return (
    <footer className="site-footer site-footer--mobile relative isolate overflow-hidden border-t border-white/10">
      <div className="relative z-10 mx-auto max-w-[1720px] px-5 pt-8 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-10">
        <section aria-labelledby="footer-brand-heading" className="text-center">
          <img
            src="/branding/logo.png"
            alt="Original JT GAMING logo"
            width="1254"
            height="1254"
            loading="lazy"
            decoding="async"
            className="mx-auto h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
          <h2
            id="footer-brand-heading"
            className="display-type mt-3 text-2xl uppercase tracking-[0.1em] text-white sm:text-3xl"
          >
            JUT GAMING
          </h2>
          <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.12em] text-white/50 sm:text-[10px] sm:tracking-[0.2em]">
            RACING <span className="text-brand">•</span> SIMULATION{' '}
            <span className="text-brand">•</span> GAMEPLAY <span className="text-brand">•</span>{' '}
            SETUP
          </p>
        </section>

        <section aria-labelledby="footer-social-heading" className="mt-5 text-center">
          <h2
            id="footer-social-heading"
            className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50"
          >
            SOCIAL CHANNELS
          </h2>
          <ul className="mt-3 flex justify-center">
            <li className="text-center">
              <a
                href="https://www.tiktok.com/@jutshotit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit verified JUT GAMING TikTok profile (opens in a new tab)"
                className="group grid h-16 w-16 place-items-center rounded-xl border border-brand/45 bg-white/[0.025] text-white transition-colors hover:border-brand/80 hover:bg-brand/10 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
              >
                <Music2 size={22} aria-hidden="true" />
              </a>
              <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.12em] text-white/55">
                TikTok
              </span>
            </li>
          </ul>
        </section>

        <nav
          aria-labelledby="footer-support-heading"
          className="mx-auto mt-6 max-w-2xl border-t border-white/10 pt-5"
        >
          <h2
            id="footer-support-heading"
            className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-white/70"
          >
            SUPPORT &amp; LEGAL
          </h2>
          <div className="mx-auto mt-2 h-px w-9 bg-brand" aria-hidden="true" />
          <ul className="mx-auto mt-3 grid max-w-xl grid-cols-2 gap-x-2 gap-y-1">
            {supportLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={mobileFooterLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section
          aria-label="Copyright"
          className="mt-5 border-t border-white/10 pt-4 text-center"
        >
          <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/40 sm:text-[10px] sm:tracking-[0.16em]">
            © 2026 JUT GAMING. ALL RIGHTS RESERVED.
          </p>
          <div className="mx-auto mt-3 h-0.5 w-12 -skew-x-[35deg] bg-brand" aria-hidden="true" />
        </section>
      </div>
    </footer>
  )
}

export function Footer() {
  return (
    <>
      <div className="hidden md:block">
        <DesktopFooter />
      </div>
      <div className="md:hidden">
        <MobileFooter />
      </div>
    </>
  )
}
