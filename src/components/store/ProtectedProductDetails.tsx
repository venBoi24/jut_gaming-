import { LockKeyhole } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../lib/auth'
import { supabase } from '../../lib/supabase'

type ProtectedDetails = {
  description: string
  specifications: Record<string, unknown>
  additional_information: string | null
}

export function ProtectedProductDetails({ productId }: { productId: string }) {
  const { user, loading: authLoading } = useAuth()
  const location = useLocation()
  const [details, setDetails] = useState<ProtectedDetails | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setDetails(null)
    setError('')
    setLoading(Boolean(user))
    if (!user) return
    let active = true
    supabase
      .from('protected_product_details')
      .select('description,specifications,additional_information')
      .eq('product_id', productId)
      .eq('is_published', true)
      .maybeSingle()
      .then(({ data, error: queryError }) => {
        if (!active) return
        if (queryError) setError('Unable to load protected product details.')
        else setDetails(data as ProtectedDetails | null)
        setLoading(false)
      })
    return () => { active = false }
  }, [productId, user])

  if (authLoading || loading) return <p className="mt-5 text-sm text-white/45">Loading protected details…</p>
  if (error) return <p role="alert" className="mt-5 text-sm text-red-300">{error}</p>
  if (!user) return <div className="mt-6 rounded-2xl border border-brand/25 bg-brand/[.05] p-5"><div className="flex items-start gap-3"><LockKeyhole className="mt-1 shrink-0 text-brand" size={18} /><div><h2 className="display-type text-2xl uppercase">Full specifications are members-only</h2><p className="mt-3 text-sm leading-6 text-white/60">Sign in to view protected product details when they are published.</p><div className="mt-4 flex flex-wrap gap-3"><Link to={`/sign-in?returnTo=${encodeURIComponent(location.pathname)}`} className="rounded-full bg-brand px-4 py-3 text-xs font-black uppercase tracking-[.12em]">Sign in</Link><Link to={`/sign-up?returnTo=${encodeURIComponent(location.pathname)}`} className="rounded-full border border-white/20 px-4 py-3 text-xs font-black uppercase tracking-[.12em]">Create account</Link></div></div></div></div>
  if (!details) return <p className="mt-5 text-sm text-white/50">No additional protected details have been published for this product.</p>
  return <section className="mt-6 rounded-2xl border border-brand/20 bg-brand/[.04] p-5 sm:p-6"><h2 className="display-type text-2xl uppercase">Protected specifications</h2><p className="mt-4 text-sm leading-7 text-white/70">{details.description}</p>{Object.keys(details.specifications).length > 0 && <dl className="mt-5 grid gap-3 sm:grid-cols-2">{Object.entries(details.specifications).map(([key, value]) => <div key={key} className="rounded-xl border border-white/10 bg-[#101116] p-4"><dt className="text-[10px] font-bold uppercase tracking-[.15em] text-white/45">{key}</dt><dd className="mt-2 text-sm text-white/75">{String(value)}</dd></div>)}</dl>}{details.additional_information && <p className="mt-5 text-sm leading-7 text-white/60">{details.additional_information}</p>}</section>
}
