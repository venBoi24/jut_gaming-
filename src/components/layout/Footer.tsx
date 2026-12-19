import { ExternalLink, MessageCircle } from 'lucide-react'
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

const footerLinkClass =
  'flex min-h-11 items-center rounded-lg px-3 text-sm text-white/65 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand'

function Copyright() {
  return <p className="text-xs leading-5 text-white/40">© {new Date().getFullYear()} JUT GAMING. All rights reserved.</p>
}

export function Footer() {
  return (
    <footer className="hidden border-t border-white/10 bg-[#0B0C10] px-5 pb-[calc(8rem+env(safe-area-inset-bottom))] pt-12 sm:px-8 sm:pt-14 md:block md:pb-10">
      <div className="mx-auto max-w-[1720px]">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_0.95fr]">
          <section
            aria-labelledby="footer-brand-heading"
            className="rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7"
          >
            <img
              src="/branding/jut shot.png"
              alt="JUT Shot It logo"
              className="mb-5 h-14 w-auto object-contain object-left"
            />
            <h2
              id="footer-brand-heading"
              className="text-sm font-black uppercase tracking-[0.18em] text-white"
            >
              JUT GAMING
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
              A gaming creator portfolio, gameplay showcase and gaming equipment platform.
            </p>
            <div className="mt-8 hidden md:block">
              <Copyright />
            </div>
          </section>

          <section
            aria-labelledby="footer-explore-heading"
            className="rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7"
          >
            <h2
              id="footer-explore-heading"
              className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-white"
            >
              Explore
            </h2>
            <nav aria-label="Footer explore">
              <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                {exploreLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <section
            aria-labelledby="footer-community-heading"
            className="rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7"
          >
            <h2
              id="footer-community-heading"
              className="text-xs font-black uppercase tracking-[0.2em] text-white"
            >
              Community Channels
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/50">
              Follow JUT GAMING through verified community channels.
            </p>
            <div className="mt-5 grid gap-2">
              <a
                href="https://www.tiktok.com/@jutshotit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit JUT GAMING on TikTok (opens in a new tab)"
                className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 text-sm font-semibold text-white/75 transition-colors hover:border-brand/40 hover:bg-brand/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span>TikTok</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <div
                role="group"
                aria-label="WhatsApp Community, coming soon"
                className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.015] px-4 text-sm text-white/45"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle size={17} aria-hidden="true" />
                  WhatsApp Community
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
                  Coming soon
                </span>
              </div>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="footer-support-heading"
          className="mt-3 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7"
        >
          <h2
            id="footer-support-heading"
            className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-white"
          >
            Support &amp; Legal
          </h2>
          <nav aria-label="Support and legal">
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-3 2xl:grid-cols-6">
              {supportLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <div className="mt-6 border-t border-white/10 pt-5 md:hidden">
          <Copyright />
        </div>
      </div>
    </footer>
  )
}
