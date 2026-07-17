import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Star, Users } from 'lucide-react'
import type { Apartment } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

interface ApartmentCardProps {
  apartment: Apartment
  index?: number
}

export function ApartmentCard({ apartment, index = 0 }: ApartmentCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-shadow hover:shadow-card"
    >
      <Link to={`/apartment/${apartment.id}`} className="block overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={apartment.images[0]}
            alt={apartment.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <Badge className="absolute left-3 top-3 bg-white/95 text-foreground shadow-sm">
            {apartment.type}
          </Badge>
        </div>
      </Link>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-sans text-lg font-semibold leading-snug text-foreground">
              <Link to={`/apartment/${apartment.id}`} className="hover:text-primary">
                {apartment.name}
              </Link>
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {apartment.location}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-sm font-semibold">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {apartment.rating.toFixed(2)}
          </div>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">{apartment.shortDescription}</p>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {apartment.guests} guests
          </span>
          <span>·</span>
          <span>
            {apartment.bedrooms === 0 ? 'Studio' : `${apartment.bedrooms} bed`}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3">
          <p className="text-foreground">
            <span className="text-lg font-bold">{formatCurrency(apartment.price)}</span>
            <span className="text-sm text-muted-foreground"> / night</span>
          </p>
          <Button asChild size="sm">
            <Link to={`/apartment/${apartment.id}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
