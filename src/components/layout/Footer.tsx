import { Music2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const supportLinks = [
  { label: 'Contact / General Support', to: '/info/contact' },
  { label: 'Privacy Policy', to: '/info/privacy' },
  { label: 'Terms of Service', to: '/info/terms' },
  { label: 'Cookie Policy', to: '/info/cookies' },
  { label: 'Account & Data Requests', to: '/info/account-data' },
  { label: 'Copyright / DMCA', to: '/info/copyright' },
]

const footerLinkClass =
  'flex min-h-11 items-center rounded-lg px-2 py-2 text-[11px] font-medium leading-snug text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none sm:px-3 sm:text-sm'

export function Footer() {
  return (
    <footer className="site-footer relative isolate overflow-hidden border-t border-white/10">
      <div className="relative z-10 mx-auto max-w-[1720px] px-5 pt-8 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-10 md:pb-5">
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
                <Link to={link.to} className={footerLinkClass}>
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
