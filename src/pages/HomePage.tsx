import { motion } from 'framer-motion'
import { ArrowDownRight, Gamepad2 } from 'lucide-react'

export function HomePage() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
      <div className="hero-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-7xl py-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-acid/30 bg-acid/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-acid"
        >
          <Gamepad2 size={15} />
          JUT is live
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="max-w-5xl font-display text-6xl uppercase leading-[0.86] tracking-tight sm:text-7xl lg:text-[9rem]"
        >
          Play hard.
          <span className="block text-acid">Create louder.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#content"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-acid px-6 py-4 text-sm font-black uppercase tracking-wider text-ink transition hover:-translate-y-1"
          >
            Explore content
            <ArrowDownRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
