interface SectionHeadingProps {
  eyebrow: string
  title: string
  copy?: string
}

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand">{eyebrow}</p>
      <h2 className="display-type text-[clamp(1.75rem,8vw,3rem)] uppercase leading-[0.92] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {copy && <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">{copy}</p>}
    </div>
  )
}
