import { useId } from 'react'

interface BrandLogoProps {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  const filterId = `jut-logo-${useId().replace(/:/g, '')}`

  return (
    <>
      {/* Treat black pixels as transparent without modifying the source image. */}
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute h-0 w-0">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1 1 1 0 0"
          />
        </filter>
      </svg>
      <img
        src="/images/branding/JUT%20Gaming%20Logo.png"
        alt="JUT Gaming"
        width="1254"
        height="1254"
        loading={priority ? 'eager' : 'lazy'}
        {...(priority ? { fetchpriority: 'high' } : {})}
        decoding="async"
        className={className}
        style={{ filter: `url(#${filterId})` }}
      />
    </>
  )
}
