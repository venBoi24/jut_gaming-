import {
  ExternalLink,
  Instagram,
  MessageCircle,
  Music2,
  X as XIcon,
  Youtube,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../ui/BrandLogo'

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
  'flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold leading-snug text-white/70 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none'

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
              src="/images/branding/JUT%20Gaming%20Logo.png"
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
    <footer className="site-footer site-footer--mobile relative isolate overflow-hidden px-4 pt-6 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:px-6">
      <div className="site-footer__panel site-footer__panel--mobile relative z-10 mx-auto max-w-md p-5">
        <nav aria-labelledby="footer-support-heading">
          <h2 id="footer-support-heading" className="sr-only">
            Support &amp; legal
          </h2>
          <ul className="space-y-0.5">
            {supportLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={mobileFooterLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul aria-label="Social channels" className="mt-4 flex items-center gap-3">
          <li>
            <a
              href="https://www.tiktok.com/@jutshotit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit verified JUT GAMING TikTok profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-xl border border-brand/45 bg-white/[0.03] text-white transition-colors hover:border-brand/80 hover:bg-brand/10 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
            >
              <Music2 size={18} aria-hidden="true" />
              <span className="sr-only">TikTok</span>
            </a>
          </li>
        </ul>

        <hr className="mt-5 border-white/10" />

        <div className="mt-4 flex items-end justify-between gap-4">
          <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.12em] text-white/45">
            © 2026 JUT GAMING.
            <br />
            All Rights Reserved.
          </p>
          <BrandLogo className="h-14 w-auto shrink-0 object-contain" />
        </div>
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
