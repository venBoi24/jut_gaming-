import {
  ExternalLink,
  Flag,
  Gamepad2,
  MessageCircle,
  Shield,
  ShoppingBag,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMetadata } from '../hooks/usePageMetadata'

const supportTopics = [
  {
    id: 'general-inquiries',
    title: 'General Inquiries',
    description:
      'For general questions about JUT GAMING and this website. There is no contact form or dedicated support inbox configured here.',
    icon: MessageCircle,
  },
  {
    id: 'gaming-content',
    title: 'Gaming Content',
    description:
      'For questions, feedback or discussion about the games and gameplay featured on the site.',
    icon: Gamepad2,
  },
  {
    id: 'store-enquiries',
    title: 'Gaming Store Enquiries',
    description:
      'Product availability and a store enquiry process have not been confirmed. Do not assume a product is currently available.',
    icon: ShoppingBag,
  },
  {
    id: 'account-privacy',
    title: 'Account & Privacy Requests',
    description:
      'Account registration and account/data request processing are not implemented. See the draft information page for the current status.',
    icon: Shield,
  },
  {
    id: 'report-a-problem',
    title: 'Report a Problem',
    description:
      'This site does not have a problem-reporting form or ticket process. A page URL and a short, non-sensitive description may help explain an issue.',
    icon: Flag,
  },
]

export function ContactSupportPage() {
  usePageMetadata(
    'Contact & General Support | JUT GAMING',
    'Verified support information for JUT GAMING. TikTok is the only confirmed public contact profile; there is no support form or inbox.',
  )

  return (
    <section className="site-section px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1720px]">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">
            JUT GAMING / Support
          </p>
          <h1 className="display-type text-5xl uppercase leading-[0.92] sm:text-6xl lg:text-8xl">
            Contact &amp; General Support
          </h1>
          <p className="mt-7 text-base leading-7 text-white/60 sm:text-lg">
            There is no contact form or dedicated support inbox on this website yet. The only
            verified public contact profile currently listed by the project is JUT GAMING on
            TikTok; messaging availability is controlled by that platform.
          </p>
          <a
            href="https://www.tiktok.com/@jutshotit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open JUT GAMING's verified TikTok profile in a new tab"
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ff514a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            JUT GAMING on TikTok
            <ExternalLink size={16} aria-hidden="true" />
          </a>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/45">
            Never send passwords, one-time codes (OTPs), or private login credentials for ordinary
            profile identification or a support question.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {supportTopics.map((topic) => {
            const Icon = topic.icon
            return (
              <div key={topic.title} className="h-full">
                <article
                  id={topic.id}
                  className="h-full scroll-mt-24 rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-6"
                >
                  <Icon size={21} className="text-brand" aria-hidden="true" />
                  <h2 className="mt-5 text-sm font-black uppercase tracking-[0.12em] text-white">
                    {topic.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-white/55">{topic.description}</p>
                  {topic.title === 'Account & Privacy Requests' && (
                    <Link
                      to="/info/account-data"
                      className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-brand/60 text-xs font-bold uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      Account &amp; data request status
                    </Link>
                  )}
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
