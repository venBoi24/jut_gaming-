import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="site-section grid min-h-[calc(100vh-80px)] place-items-center px-5 pb-16 pt-32 sm:px-8">
      <div className="text-center">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">404</p>
        <h1 className="display-type text-5xl uppercase leading-none sm:text-7xl">Page Not Found</h1>
        <p className="mx-auto mt-6 max-w-lg leading-7 text-white/60">
          The requested page does not exist on JUT GAMING.
        </p>
        <Link
          to="/"
          className="mt-9 inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#ff514a]"
        >
          Return Home
        </Link>
      </div>
    </section>
  )
}
