import { Link } from 'react-router-dom'

export interface LegalDraftSection {
  heading: string
  body: string
  items?: string[]
}

interface LegalDraftPageProps {
  eyebrow?: string
  title: string
  summary: string
  sections?: LegalDraftSection[]
  draft?: boolean
}

export function LegalDraftPage({
  eyebrow = 'JUT GAMING / Information',
  title,
  summary,
  sections = [],
  draft = true,
}: LegalDraftPageProps) {
  return (
    <section className="site-section px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1720px]">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">{eyebrow}</p>
          <h1 className="display-type text-[clamp(2rem,8vw,3rem)] uppercase leading-[0.92] sm:text-6xl lg:text-8xl">
            {title}
          </h1>
          {draft && (
            <p
              role="status"
              className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-brand/40 bg-brand/[0.08] px-4 text-xs font-black uppercase tracking-[0.16em] text-[#ff7771]"
            >
              DRAFT — NOT YET PUBLISHED
            </p>
          )}
          <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">{summary}</p>
        </div>

        {sections.length > 0 && (
          <div className="mt-10 grid gap-3 lg:grid-cols-2">
            {sections.map((section) => (
              <div key={section.heading} className="h-full">
                <section
                  aria-labelledby={`draft-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="h-full rounded-2xl border border-white/10 bg-[#101116] p-5 sm:p-7"
                >
                  <h2
                    id={`draft-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className="text-sm font-black uppercase tracking-[0.12em] text-white"
                  >
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-white/55">{section.body}</p>
                  {section.items && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-white/55 marker:text-brand">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-sm leading-6 text-white/50">
            {draft
              ? 'This page is an unpublished foundation, not a final policy or a statement of unconfirmed practices.'
              : 'This notice describes the website behavior implemented in this release. It does not make jurisdiction-specific legal or compliance claims.'}
          </p>
          <Link
            to="/info/contact"
            className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            Contact / General Support
          </Link>
        </div>
      </div>
    </section>
  )
}
