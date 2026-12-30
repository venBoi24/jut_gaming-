import { LockKeyhole, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/auth'
import { ProtectedContentPrompt } from './ProtectedContentPrompt'

type ContentType = 'SETUP' | 'GAMEPLAY'
type ProtectedItem = { id: string; title: string; description: string; preview_information: string | null; media_path: string; content_type: ContentType }

export function ProtectedContentSection({ type }: { type: ContentType }) {
  const { user, loading: authLoading } = useAuth()
  const [items, setItems] = useState<ProtectedItem[]>([])
  const [media, setMedia] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [prompt, setPrompt] = useState(false)
  const userId = user?.id
  const signedOut = !authLoading && !user

  useEffect(() => {
    let active = true
    setItems([]); setMedia({}); setError(''); setLoading(true)
    // Only signed-in users may read protected_content.
    if (!userId) return
    async function load() {
      const { data, error: queryError } = await supabase.from('protected_content').select('id,title,description,preview_information,media_path,content_type').eq('content_type', type).eq('is_published', true).order('created_at', { ascending: false })
      if (!active) return
      if (queryError) setError(queryError.message)
      else setItems((data ?? []) as ProtectedItem[])
      setLoading(false)
    }
    load()
    return () => { active = false }
  }, [type, userId])

  async function unlock() {
    if (!user) return setPrompt(true)
    try {
      const urls = await Promise.all(items.map(async (item) => {
      const { data, error: signedError } = await supabase.storage.from('protected-media').createSignedUrl(item.media_path, 60)
      if (signedError) throw signedError
      return [item.id, data.signedUrl] as const
      }))
      setMedia(Object.fromEntries(urls))
    } catch {
      setError('Unable to unlock this archive right now.')
    }
  }

  return <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28"><div className="mx-auto max-w-[1720px]"><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.24em] text-brand">Members archive / {type}</p><h2 className="display-type text-4xl uppercase leading-[.94] sm:text-6xl">The full {type.toLowerCase()} record.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/55">Public previews stay open. Sign in to unlock the complete JUT GAMING archive.</p></div><button onClick={unlock} disabled={authLoading || (!signedOut && loading)} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-5 text-xs font-black uppercase tracking-[.12em] disabled:opacity-50"><LockKeyhole size={15} /> Unlock archive</button></div>{error && !signedOut && <p role="alert" className="mt-8 text-sm text-red-300">Unable to load this archive right now.</p>}{signedOut ? <div className="mt-10 rounded-2xl border border-white/10 p-6"><p className="text-sm text-white/60">Sign in or create a free account to view the members archive.</p><div className="mt-5 flex flex-wrap gap-3"><Link to={`/sign-in?returnTo=${encodeURIComponent(window.location.pathname)}`} className="rounded-full bg-brand px-5 py-3 text-xs font-black uppercase tracking-[.12em]">Sign in</Link><Link to={`/sign-up?returnTo=${encodeURIComponent(window.location.pathname)}`} className="rounded-full border border-white/20 px-5 py-3 text-xs font-black uppercase tracking-[.12em]">Create account</Link></div></div> : loading ? <p className="mt-10 text-sm text-white/45">Loading archive…</p> : items.length === 0 ? <p className="mt-10 rounded-2xl border border-white/10 p-6 text-sm text-white/45">No published {type.toLowerCase()} content is available yet.</p> : <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{items.map((item) => <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-ink"><div className="relative aspect-video bg-black">{media[item.id] ? <video className="h-full w-full object-cover" controls playsInline src={media[item.id]} /> : <div className="grid h-full place-items-center p-6 text-center"><Play className="text-brand" size={30} /><p className="mt-3 text-xs uppercase tracking-[.14em] text-white/45">{item.preview_information || 'Members-only media'}</p></div>}</div><div className="p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-white/55">{media[item.id] ? item.description : item.preview_information || 'Sign in to view the full content.'}</p></div></article>)}</div>}{prompt && <ProtectedContentPrompt returnTo={window.location.pathname} onClose={() => setPrompt(false)} />}</div></section>
}
