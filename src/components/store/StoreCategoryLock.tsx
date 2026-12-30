import { Link, useLocation } from 'react-router-dom'

export function StoreCategoryLock({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const returnTo = new URLSearchParams(location.search).get('returnTo') ?? `${location.pathname}${location.search}`
  const authQuery = `?returnTo=${encodeURIComponent(returnTo)}`

  return (
    <div className="store-category-lock">
      <div ref={(node) => { node?.toggleAttribute('inert', true) }} aria-hidden="true" className="store-category-lock__catalogue">
        {children}
      </div>
      <div className="store-category-lock__scrim" />
      <section className="store-category-lock__panel feature-glass" aria-labelledby="store-lock-title">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand">JUT GAMING / Members</p>
        <h2 id="store-lock-title" className="display-type mt-3 text-4xl uppercase leading-none sm:text-5xl">Unlock the full Store</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
          Create an account or sign in to browse product listings and unlock verified specifications.
        </p>
        <div className="mt-6 grid gap-3 sm:flex">
          <Link to={`/sign-in${authQuery}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-xs font-black uppercase tracking-[0.12em] text-white hover:bg-[#ff514a]">
            Sign in
          </Link>
          <Link to={`/sign-up${authQuery}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-xs font-black uppercase tracking-[0.12em] text-white hover:border-brand hover:text-brand">
            Create account
          </Link>
        </div>
      </section>
    </div>
  )
}
