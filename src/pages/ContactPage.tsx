import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ExternalLink,
  Flag,
  Gamepad2,
  MessageCircle,
  Shield,
  ShoppingBag,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui/Reveal'
import { usePageMetadata } from '../hooks/usePageMetadata'

const visitorPaths = [
  {
    title: 'General inquiries',
    detail: 'Read the general support guidance. No direct inbox or form is configured.',
    to: '/info/contact#general-inquiries',
    action: 'General support',
    icon: MessageCircle,
  },
  {
    title: 'Gaming content',
    detail: 'Questions and discussion about games or creator content.',
    to: '/info/contact#gaming-content',
    action: 'Content guidance',
    icon: Gamepad2,
  },
  {
    title: 'Store enquiries',
    detail: 'Product availability and order enquiries are not currently processed on this site.',
    to: '/info/contact#store-enquiries',
    action: 'Store support status',
    icon: ShoppingBag,
  },
  {
    title: 'Privacy requests',
    detail: 'No account or data-request system is active. Review the current draft status first.',
    to: '/info/account-data',
    action: 'Account & data status',
    icon: Shield,
  },
  {
    title: 'Report a problem',
    detail: 'There is no ticket form. See the support guidance for a safe way to describe an issue.',
    to: '/info/contact#report-a-problem',
    action: 'Problem-report guidance',
    icon: Flag,
  },
]

export function ContactPage() {
  const reduceMotion = useReducedMotion()

  usePageMetadata(
    'Contact JUT GAMING',
    'Find honest contact pathways for JUT GAMING. TikTok is the only verified public profile; no email, phone number or submission form is configured.',
  )

  return (
    <div className="overflow-hidden">
      <section className="hero-fallback relative isolate min-h-svh overflow-hidden border-b border-white/10 px-5 pt-24 sm:px-8 sm:pt-32 md:min-h-[640px] lg:min-h-[700px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-36 top-12 h-[420px] w-[420px] rounded-full border border-white/[0.05] sm:right-[8%] sm:h-[580px] sm:w-[580px]" />
          <div className="absolute right-[5%] top-32 h-[280px] w-[280px] rounded-full border border-brand/15 sm:right-[17%] sm:h-[390px] sm:w-[390px]" />
        </div>
        <div className="relative mx-auto grid min-h-[560px] w-full max-w-[1720px] items-center gap-10 pb-16 pt-8 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div className="max-w-4xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
              className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55 sm:text-xs"
            >
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              JUT GAMING / Contact
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.06 }}
              className="display-type max-w-4xl text-[clamp(2.7rem,9vw,7.5rem)] uppercase leading-[0.86] tracking-[-0.05em]"
            >
              Start with
              <span className="mt-2 block text-brand">the right path.</span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
              className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
            >
              Choose the closest topic below. The only verified public contact profile currently
              available is TikTok; messaging and replies are controlled by that platform.
            </motion.p>
            <a
              href="https://www.tiktok.com/@jutshotit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the verified JUT GAMING TikTok profile in a new tab"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              TikTok / @jutshotit <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          <Reveal className="relative mx-auto hidden aspect-square w-full max-w-[340px] items-center justify-center rounded-full border border-white/10 bg-[#101116]/70 lg:flex">
            <div className="absolute inset-[12%] rounded-full border border-brand/20" aria-hidden="true" />
            <div className="absolute inset-[28%] rounded-full border border-white/10" aria-hidden="true" />
            <div className="relative rounded-full border border-white/10 bg-ink p-7 text-brand">
              <MessageCircle size={42} strokeWidth={1.2} aria-hidden="true" />
            </div>
            <p className="absolute bottom-[13%] text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              Verified contact only
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contact-paths-heading" className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              01 / Visitor pathways
            </p>
            <h2
              id="contact-paths-heading"
              className="display-type max-w-5xl text-4xl uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            >
              What do you need?
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg">
              These links lead to the relevant guidance. They do not submit information or create
              a support ticket.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-2 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {visitorPaths.map((path, index) => {
                const Icon = path.icon
                return (
                  <Reveal key={path.title} delay={index * 0.035}>
                    <Link
                      to={path.to}
                      className="group flex min-h-20 items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#101116] px-4 py-4 transition-colors hover:border-brand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:px-5"
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={17} className="shrink-0 text-brand" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-white/75 group-hover:text-white">
                          {path.title}
                        </span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-white/35 group-hover:text-brand" aria-hidden="true" />
                    </Link>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.06}>
              <aside className="h-full rounded-2xl border border-brand/20 bg-[linear-gradient(145deg,rgba(238,62,55,0.08),rgba(16,17,22,0.85)_50%,#101116)] p-6 sm:p-8 lg:p-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                  Contact status
                </p>
                <h3 className="display-type mt-5 text-3xl uppercase leading-tight sm:text-4xl">
                  No inbox. No form. No guesswork.
                </h3>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55">
                  This website does not publish an email address or phone number and does not
                  collect messages through a form. TikTok is the only verified public profile
                  linked here. Availability of direct messages is set by TikTok.
                </p>
                <p className="mt-4 max-w-2xl text-xs leading-6 text-white/40">
                  Do not send passwords, one-time codes, payment details or other sensitive
                  credentials in a public social message.
                </p>
                <Link
                  to="/info/contact"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-brand/60 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-white/80 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  Full support guidance <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
        <Reveal className="mx-auto flex max-w-[1720px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand">
              Privacy and account data
            </p>
            <h2 className="display-type text-3xl uppercase leading-tight sm:text-4xl">
              Read the current request status first.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
              Privacy, account and data pages are clearly marked drafts; no request processing is
              currently implemented.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/info/privacy"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 hover:border-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Privacy draft <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/info/account-data"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Account &amp; data status <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
