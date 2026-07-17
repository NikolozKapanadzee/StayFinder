import { motion } from 'framer-motion'
import { SearchForm } from '@/features/search/SearchForm'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=2000&h=1200&fit=crop"
          alt="Modern apartment interior"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/55 to-primary/85" />
      </div>

      <div className="container-app relative flex min-h-[88vh] flex-col justify-center py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center text-white"
        >
          <p className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
            Premium apartment stays
          </p>
          <h1 className="font-display text-5xl leading-tight sm:text-6xl md:text-7xl">
            StayFinder
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Discover curated apartments in the world&apos;s most inspiring cities — book with
            confidence in minutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-10 w-full max-w-5xl"
        >
          <SearchForm variant="hero" />
        </motion.div>
      </div>
    </section>
  )
}
