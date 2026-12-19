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

const footerLinkClass =
  'flex min-h-11 items-center rounded-lg px-3 text-xs font-medium text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-sm'

const mobileFooterLinkClass =
  'flex min-h-11 items-center rounded-lg px-2 py-2 text-[11px] font-medium leading-snug text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none sm:px-3 sm:text-sm'

function DesktopFooter() {
  return (
    <footer className="site-footer relative isolate overflow-hidden border-t border-white/10">
      <section
        aria-labelledby="desktop-footer-contact-heading"
        className="site-footer__contact border-b border-white/10 px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
      >
        <div className="site-footer__visual" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="relative z-10 mx-auto max-w-[1720px]">
          <p className="mb-5 text-[10px] font-black uppercase tracking-[0.24em] text-brand sm:text-xs">
            07 / CONTACT
          </p>
          <h2
            id="desktop-footer-contact-heading"
            className="display-type max-w-[15ch] text-[clamp(1.75rem,8.2vw,4.75rem)] uppercase leading-[0.9] tracking-[-0.045em] text-white"
          >
            FOLLOW THE
            <br />
            NEXT HIGHLIGHT.
          </h2>
          <div className="mt-5 h-px w-20 bg-brand" aria-hidden="true" />
          <a
            href="https://www.tiktok.com/@jutshotit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open JUT GAMING on TikTok (opens in a new tab)"
            className="mt-6 inline-flex min-h-12 items-center gap-3 border-b border-brand/80 pb-2 text-xs font-black uppercase tracking-[0.16em] text-white transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-sm"
          >
            <span>OPEN TIKTOK</span>
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <div className="relative mx-auto max-w-[1720px] px-5 pb-10 pt-9 sm:px-8 sm:pt-12">
        <section aria-labelledby="desktop-footer-social-heading" className="text-center">
          <h2
            id="desktop-footer-social-heading"
            className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-white/50 sm:text-xs"
          >
            SOCIAL CHANNELS
          </h2>
          <ul className="mx-auto grid max-w-md grid-cols-4 gap-2">
            <li>
              <a
                href="https://www.tiktok.com/@jutshotit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit verified JUT GAMING TikTok profile (opens in a new tab)"
                className="group flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border border-brand/35 bg-brand/[0.08] text-brand transition-colors hover:border-brand/70 hover:bg-brand/[0.14] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Music2 size={21} aria-hidden="true" />
                <span className="text-[9px] font-black uppercase tracking-[0.1em]">TikTok</span>
              </a>
            </li>
            {unavailableSocials.map(({ label, Icon }) => (
              <li key={label}>
                <div
                  role="img"
                  aria-label={`${label}: not linked; no verified JUT GAMING profile`}
                  className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] text-white/35"
                >
                  <Icon size={20} aria-hidden="true" />
                  <span className="text-[8px] font-bold uppercase tracking-[0.08em]">
                    Not linked
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
            <MessageCircle size={14} aria-hidden="true" />
            WhatsApp Community · Coming soon
          </p>
        </section>

        <section
          aria-labelledby="desktop-footer-brand-heading"
          className="mt-9 border-y border-white/10 py-8 text-center sm:py-10"
        >
          <img
            src="/branding/jut shot.png"
            alt="JUT GAMING logo"
            width="2426"
            height="2312"
            className="mx-auto h-24 w-24 object-contain sm:h-28 sm:w-28"
          />
          <h2
            id="desktop-footer-brand-heading"
            className="display-type mt-3 text-2xl uppercase tracking-[0.1em] text-white sm:text-3xl"
          >
            JUT GAMING
          </h2>
          <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45 sm:text-[10px] sm:tracking-[0.24em]">
            RACING <span className="text-brand">•</span> SIMULATION{' '}
            <span className="text-brand">•</span> GAMEPLAY <span className="text-brand">•</span>{' '}
            SETUP
          </p>
        </section>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
          <nav aria-labelledby="desktop-footer-explore-heading">
            <h2
              id="desktop-footer-explore-heading"
              className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/65"
            >
              Explore
            </h2>
            <ul className="grid grid-cols-2 gap-x-1 gap-y-1">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="desktop-footer-support-heading">
            <h2
              id="desktop-footer-support-heading"
              className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/65"
            >
              Support &amp; Legal
            </h2>
            <ul className="grid grid-cols-2 gap-x-1 gap-y-1 sm:grid-cols-1 lg:grid-cols-2">
              {supportLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/40 sm:text-[10px] sm:tracking-[0.18em]">
            © 2026 JUT GAMING. ALL RIGHTS RESERVED.
          </p>
          <div className="mx-auto mt-5 h-0.5 w-16 -skew-x-[35deg] bg-brand" aria-hidden="true" />
        </div>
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
