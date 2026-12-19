import { Link } from 'react-router-dom'

interface PageFoundationProps {
  eyebrow: string
  title: string
  description: string
}

export function PageFoundation({ eyebrow, title, description }: PageFoundationProps) {
  return (
    <section className="min-h-[calc(100vh-80px)] px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-7xl border-l border-brand/60 pl-6 sm:pl-10">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">{eyebrow}</p>
        <h1 className="display-type max-w-4xl text-5xl uppercase leading-[0.92] sm:text-6xl lg:text-8xl">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
          {description}
        </p>
        <Link
          to="/"
          className="mt-9 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm font-bold uppercase tracking-[0.12em] transition hover:border-brand hover:text-brand"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
