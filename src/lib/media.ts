export function publicAssetUrl(source: string): string {
  if (!source.startsWith('/images/')) return source

  return encodeURI(decodeURIComponent(source))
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
