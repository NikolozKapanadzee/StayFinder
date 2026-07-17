import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BadgeCheck, Clock3, HeartHandshake, ShieldCheck, Star } from 'lucide-react'
import { Hero } from '@/features/home/Hero'
import { ApartmentCard } from '@/features/apartments/ApartmentCard'
import { Button } from '@/components/ui/button'
import { destinations, getFeaturedApartments, testimonials } from '@/data/apartments'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Verified listings',
    description: 'Every apartment is reviewed for quality, accuracy, and host reliability.',
  },
  {
    icon: Clock3,
    title: 'Instant booking',
    description: 'Reserve in seconds with transparent pricing and immediate confirmation.',
  },
  {
    icon: HeartHandshake,
    title: 'Guest-first support',
    description: 'From arrival tips to itinerary help, our team is with you throughout your stay.',
  },
  {
    icon: BadgeCheck,
    title: 'Flexible stays',
    description: 'Studios to villas — find the right home for weekends, remote work, or escapes.',
  },
]

export function HomePage() {
  const featured = getFeaturedApartments()

  return (
    <>
      <Hero />

      <section className="container-app py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">Featured destinations</h2>
            <p className="mt-2 text-muted-foreground">Popular cities guests are exploring right now.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link to="/search">View all</Link>
          </Button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/search?destination=${encodeURIComponent(dest.name)}`}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <div className="aspect-[5/4] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="font-display text-3xl">{dest.name}</h3>
                  <p className="text-sm text-white/80">
                    {dest.country} · {dest.stays} stays
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-app">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl text-foreground sm:text-5xl">Popular apartments</h2>
              <p className="mt-2 text-muted-foreground">
                Handpicked stays with outstanding ratings and guest love.
              </p>
            </div>
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/search">Explore more</Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((apt, i) => (
              <ApartmentCard key={apt.id} apartment={apt} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="container-app py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">Why travelers choose StayFinder</h2>
          <p className="mt-3 text-muted-foreground">
            A refined booking experience built around trust, clarity, and beautiful places to stay.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-white p-6 shadow-soft"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-sans text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="bg-primary py-20 text-white">
        <div className="container-app">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-4xl sm:text-5xl">Loved by modern travelers</h2>
            <p className="mt-3 text-white/70">Real stories from guests who booked through StayFinder.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white/10 p-6 backdrop-blur"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-300 text-amber-300" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-white/90">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <cite className="not-italic font-semibold">{t.name}</cite>
                    <p className="text-xs text-white/60">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
