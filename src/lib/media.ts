import { supabase } from './supabase'

const publicAssetBaseUrl = supabase.storage.from('public-assets').getPublicUrl('').data.publicUrl

export function publicAssetUrl(source: string): string {
  if (!source.startsWith('/images/')) return source

  const storagePath = decodeURIComponent(source.slice('/'.length)).replace(
    'HyperX Pulsefire Haste 2 — Black',
    'HyperX Pulsefire Haste 2 - Black',
  )
  return `${publicAssetBaseUrl}${encodeURI(storagePath)}`
}

export function publicAssetSrcSet(srcSet: string | undefined): string | undefined {
  if (!srcSet) return undefined
  return srcSet
    .split(',')
    .map((candidate) => {
      const [source, width] = candidate.trim().split(/\s+/)
      return `${publicAssetUrl(source)}${width ? ` ${width}` : ''}`
    })
    .join(', ')
}
