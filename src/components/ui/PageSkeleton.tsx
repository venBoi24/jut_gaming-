import { useEffect } from 'react'

type SkeletonMedia = 'none' | 'circle' | 'square' | 'wide' | 'landscape' | 'portrait'

interface PageSkeletonProps {
  pathname: string
  onLoadingChange?: (isLoading: boolean) => void
}

interface SkeletonGridProps {
  count: number
  columns?: 'two' | 'three' | 'four'
  media?: SkeletonMedia
}

const gridColumns = {
  two: 'md:grid-cols-2',
  three: 'md:grid-cols-2 xl:grid-cols-3',
  four: 'sm:grid-cols-2 xl:grid-cols-4',
}

const mediaAspect = {
  circle: 'aspect-square rounded-full',
  square: 'aspect-square rounded-2xl',
  wide: 'aspect-video rounded-2xl',
  landscape: 'aspect-[4/3] rounded-2xl',
  portrait: 'aspect-[4/5] rounded-2xl',
}

const informationPages: Record<string, { label: string; sections: number }> = {
  '/info/privacy': { label: 'Privacy Policy', sections: 3 },
  '/info/terms': { label: 'Terms', sections: 0 },
  '/info/cookies': { label: 'Cookies', sections: 0 },
  '/info/account-data': { label: 'Account and Data', sections: 2 },
  '/info/copyright': { label: 'Copyright', sections: 0 },
}

export function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={`skeleton-block ${className}`} />
}

export function SkeletonText({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }, (_, index) => (
        <SkeletonBlock
          key={index}
          className={`h-3.5 ${index === lines - 1 ? 'w-2/3' : 'w-full'}`}
        />
      ))}
    </div>
  )
}

export function SkeletonCircle({ className = '' }: { className?: string }) {
  return <SkeletonBlock className={`aspect-square rounded-full ${className}`} />
}

export function SkeletonImage({
  aspect = 'wide',
  className = '',
}: {
  aspect?: Exclude<SkeletonMedia, 'none'>
  className?: string
}) {
  return <SkeletonBlock className={`${mediaAspect[aspect]} ${className}`} />
}

export function SkeletonCard({
  media = 'wide',
}: {
  media?: SkeletonMedia
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-[#101116] p-4 sm:p-5">
      {media !== 'none' && <SkeletonImage aspect={media} />}
      <SkeletonBlock className="mt-5 h-3 w-1/2" />
      <SkeletonBlock className="mt-3 h-5 w-4/5" />
      <SkeletonText lines={2} className="mt-4" />
    </div>
  )
}

export function SkeletonGrid({ count, columns = 'three', media = 'wide' }: SkeletonGridProps) {
  return (
    <div className={`grid gap-3 ${gridColumns[columns]}`}>
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} media={media} />
      ))}
    </div>
  )
}

function SkeletonHero({
  media = 'none',
  mobileMedia = false,
  mediaFirstOnMobile = false,
}: {
  media?: SkeletonMedia
  mobileMedia?: boolean
  mediaFirstOnMobile?: boolean
}) {
  const mediaClass = `${
    mobileMedia ? '' : 'hidden lg:block'
  } ${mediaFirstOnMobile ? 'order-first md:order-none' : ''} ${
    media === 'circle'
      ? 'mx-auto w-full max-w-[420px] rounded-full'
      : media === 'square'
        ? 'mx-auto w-full max-w-[460px]'
        : media === 'wide'
          ? 'w-full max-w-[620px]'
          : 'w-full max-w-[600px]'
  }`

  return (
    <section className="hero-fallback relative isolate border-b border-white/10 px-5 pb-16 pt-24 sm:px-8 sm:pt-32">
      <div className="mx-auto grid min-h-[520px] max-w-[1720px] items-center gap-10 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="w-full max-w-4xl">
          <SkeletonBlock className="mb-7 h-3 w-40" />
          <div className="space-y-3">
            <SkeletonBlock className="h-12 w-full max-w-[38rem] sm:h-16 lg:h-24" />
            <SkeletonBlock className="h-12 w-2/3 max-w-[28rem] sm:h-16 lg:h-24" />
          </div>
          <SkeletonText lines={2} className="mt-7 max-w-2xl" />
          <div className="mt-8 flex flex-wrap gap-3">
            <SkeletonBlock className="h-12 w-40 rounded-full" />
            <SkeletonBlock className="h-12 w-36 rounded-full" />
          </div>
        </div>
        {media === 'circle' ? (
          <SkeletonCircle className={mediaClass} />
        ) : media !== 'none' ? (
          <SkeletonImage
            aspect={media}
            className={mediaClass}
          />
        ) : null}
      </div>
    </section>
  )
}

function SkeletonSectionHeading() {
  return (
    <div className="mb-10 max-w-4xl">
      <SkeletonBlock className="mb-5 h-3 w-36" />
      <SkeletonBlock className="h-9 w-full max-w-[36rem] sm:h-14" />
      <SkeletonText lines={2} className="mt-6 max-w-2xl" />
    </div>
  )
}

function SkeletonRows({ count = 3 }: { count?: number }) {
  return (
    <div className="border-t border-white/10">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="grid min-h-28 items-center gap-4 border-b border-white/10 py-6 sm:grid-cols-[72px_1fr_160px]"
        >
          <SkeletonBlock className="h-3 w-8" />
          <div>
            <SkeletonBlock className="mb-3 h-3 w-32" />
            <SkeletonBlock className="h-7 w-4/5 max-w-md sm:h-9" />
          </div>
          <SkeletonBlock className="h-12 w-20 justify-self-end" />
        </div>
      ))}
    </div>
  )
}

function SkeletonList({ count = 4 }: { count?: number }) {
  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#101116] px-5 sm:px-7">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex min-h-16 items-center justify-between gap-5 py-5 sm:min-h-20"
        >
          <SkeletonBlock className="h-4 w-3/5 max-w-md" />
          <SkeletonBlock className="h-3 w-28" />
        </div>
      ))}
    </div>
  )
}

function SkeletonClosing() {
  return (
    <section className="border-y border-white/10 bg-[#101116] px-5 py-16 sm:px-8 md:py-20">
      <div className="mx-auto flex max-w-[1720px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-3xl">
          <SkeletonBlock className="mb-4 h-3 w-36" />
          <SkeletonBlock className="h-8 w-full max-w-2xl sm:h-10" />
          <SkeletonText lines={2} className="mt-4 max-w-xl" />
        </div>
        <div className="flex flex-wrap gap-3">
          <SkeletonBlock className="h-12 w-36 rounded-full" />
          <SkeletonBlock className="h-12 w-40 rounded-full" />
        </div>
      </div>
    </section>
  )
}

function HomeSkeleton() {
  return (
    <>
      <SkeletonHero media="square" mobileMedia />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-[0.65fr_1.35fr]">
          <SkeletonBlock className="h-3 w-40" />
          <div>
            <SkeletonBlock className="h-10 w-full max-w-3xl sm:h-14" />
            <SkeletonText lines={3} className="mt-7 max-w-2xl" />
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonRows />
        </div>
      </section>
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} media="portrait" />
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={2} columns="two" media="none" />
        </div>
      </section>
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] items-center gap-8 lg:grid-cols-2">
          <div>
            <SkeletonSectionHeading />
            <SkeletonBlock className="h-3 w-56" />
          </div>
          <SkeletonImage aspect="wide" />
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} media="none" />
        </div>
      </section>
      <SkeletonClosing />
    </>
  )
}

function AboutSkeleton() {
  return (
    <>
      <SkeletonHero media="circle" mobileMedia mediaFirstOnMobile />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-[0.62fr_1.38fr]">
          <SkeletonBlock className="h-3 w-40" />
          <div>
            <SkeletonBlock className="h-10 w-full max-w-3xl sm:h-14" />
            <SkeletonText lines={4} className="mt-7 max-w-2xl" />
          </div>
        </div>
      </section>
      <section className="bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} media="none" />
        </div>
      </section>
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-2">
          <div>
            <SkeletonSectionHeading />
          </div>
          <SkeletonGrid count={3} columns="three" media="none" />
        </div>
      </section>
      <SkeletonClosing />
      <SkeletonClosing />
    </>
  )
}

function GamesSkeleton() {
  return (
    <>
      <SkeletonHero />
      <section className="bg-[#101116] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto space-y-12 max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} columns="three" media="wide" />
        </div>
      </section>
    </>
  )
}

function GameDetailSkeleton() {
  return (
    <>
      <SkeletonHero media="wide" mobileMedia />
      <section className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={2} columns="two" media="none" />
        </div>
      </section>
      <section className="bg-[#101116] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={2} columns="two" media="none" />
        </div>
      </section>
    </>
  )
}

function GameplaySkeleton() {
  return (
    <>
      <SkeletonHero media="wide" />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} media="wide" />
        </div>
      </section>
      <SkeletonClosing />
    </>
  )
}

function MapsSkeleton() {
  return (
    <>
      <SkeletonHero media="landscape" />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={4} columns="two" media="none" />
        </div>
      </section>
      <section className="bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={4} columns="two" media="none" />
        </div>
      </section>
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1720px] gap-8 lg:grid-cols-2">
          <div>
            <SkeletonSectionHeading />
          </div>
          <SkeletonList />
        </div>
      </section>
      <SkeletonClosing />
    </>
  )
}

function SetupSkeleton() {
  return (
    <>
      <SkeletonHero media="circle" />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonGrid count={3} media="none" />
        </div>
      </section>
      <section className="bg-[#101116] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <SkeletonList count={5} />
        </div>
      </section>
      <SkeletonClosing />
    </>
  )
}

function ContactSkeleton() {
  return (
    <>
      <SkeletonHero media="circle" />
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1720px]">
          <SkeletonSectionHeading />
          <div className="mt-12 grid gap-2 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {Array.from({ length: 5 }, (_, index) => (
                <div
                  key={index}
                  className="flex min-h-20 items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#101116] px-4 py-4 sm:px-5"
                >
                  <SkeletonBlock className="h-4 w-3/5 max-w-48" />
                  <SkeletonBlock className="h-4 w-4 rounded-full" />
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101116] p-6 sm:p-8 lg:p-10">
              <SkeletonBlock className="h-3 w-32" />
              <SkeletonBlock className="mt-5 h-8 w-full max-w-lg sm:h-10" />
              <SkeletonText lines={4} className="mt-5 max-w-2xl" />
              <SkeletonBlock className="mt-7 h-10 w-48" />
            </div>
          </div>
        </div>
      </section>
      <SkeletonClosing />
    </>
  )
}

function DocumentSkeleton({
  support = false,
  sections = 0,
}: {
  support?: boolean
  sections?: number
}) {
  return (
    <section className="min-h-[70vh] px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1720px]">
        <div className="max-w-4xl">
          <SkeletonBlock className="mb-5 h-3 w-40" />
          <SkeletonBlock className="h-12 w-full max-w-[42rem] sm:h-16 lg:h-20" />
          <SkeletonText lines={support ? 3 : 2} className="mt-7 max-w-3xl" />
          {support && <SkeletonBlock className="mt-7 h-12 w-52 rounded-full" />}
        </div>
        {support && (
          <div className="mt-12">
            <SkeletonGrid count={5} columns="three" media="none" />
          </div>
        )}
        {sections > 0 && (
          <div className="mt-10">
            <SkeletonGrid count={sections} columns="two" media="none" />
          </div>
        )}
        <div className="mt-10 border-t border-white/10 pt-6">
          <SkeletonText lines={2} className="max-w-3xl" />
          <SkeletonBlock className="mt-5 h-11 w-52 rounded-full" />
        </div>
      </div>
    </section>
  )
}

function StoreSkeleton() {
  return (
    <section className="min-h-[calc(100vh-80px)] px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-7xl border-l border-brand/30 pl-6 sm:pl-10">
        <SkeletonBlock className="mb-5 h-3 w-36" />
        <SkeletonBlock className="h-12 w-full max-w-[34rem] sm:h-16 lg:h-20" />
        <SkeletonText lines={3} className="mt-7 max-w-2xl" />
        <SkeletonBlock className="mt-9 h-11 w-40 rounded-full" />
      </div>
    </section>
  )
}

function NotFoundSkeleton() {
  return (
    <section className="grid min-h-[calc(100vh-80px)] place-items-center px-5 pb-16 pt-32 sm:px-8">
      <div className="w-full max-w-2xl text-center">
        <SkeletonBlock className="mx-auto mb-5 h-3 w-12" />
        <SkeletonBlock className="mx-auto h-12 w-full max-w-xl sm:h-16" />
        <SkeletonText lines={2} className="mx-auto mt-6 max-w-md" />
        <SkeletonBlock className="mx-auto mt-9 h-11 w-40 rounded-full" />
      </div>
    </section>
  )
}

export function PageSkeleton({ pathname, onLoadingChange }: PageSkeletonProps) {
  let pageLabel = 'page'
  let content = <NotFoundSkeleton />

  if (pathname === '/') {
    pageLabel = 'home'
    content = <HomeSkeleton />
  } else if (pathname === '/about') {
    pageLabel = 'About JUT'
    content = <AboutSkeleton />
  } else if (pathname === '/games') {
    pageLabel = 'Games'
    content = <GamesSkeleton />
  } else if (pathname.startsWith('/games/')) {
    pageLabel = 'Game details'
    content = <GameDetailSkeleton />
  } else if (pathname === '/gameplay') {
    pageLabel = 'Gameplay'
    content = <GameplaySkeleton />
  } else if (pathname === '/maps-mods') {
    pageLabel = 'Maps and Mods'
    content = <MapsSkeleton />
  } else if (pathname === '/setup') {
    pageLabel = 'Gaming Setup'
    content = <SetupSkeleton />
  } else if (pathname === '/store') {
    pageLabel = 'Gaming Store'
    content = <StoreSkeleton />
  } else if (pathname === '/contact') {
    pageLabel = 'Contact'
    content = <ContactSkeleton />
  } else if (pathname === '/info/contact') {
    pageLabel = 'Contact Support'
    content = <DocumentSkeleton support />
  } else if (informationPages[pathname]) {
    const infoPage = informationPages[pathname]
    pageLabel = infoPage.label
    content = <DocumentSkeleton sections={infoPage.sections} />
  } else {
    pageLabel = 'Not Found'
  }

  useEffect(() => {
    onLoadingChange?.(true)
    return () => onLoadingChange?.(false)
  }, [onLoadingChange])

  return (
    <div aria-busy="true" className="min-h-[70vh]">
      <span className="sr-only" role="status" aria-live="polite">
        Loading {pageLabel} content.
      </span>
      <div aria-hidden="true">{content}</div>
    </div>
  )
}
