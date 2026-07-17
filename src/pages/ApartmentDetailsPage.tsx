import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Bath, BedDouble, MapPin, Star, Users, Wifi } from 'lucide-react'
import { ImageGallery } from '@/features/apartments/ImageGallery'
import { ReviewCard } from '@/features/apartments/ReviewCard'
import { BookingCard } from '@/features/booking/BookingCard'
import { DetailSkeleton } from '@/components/shared/LoadingStates'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getApartmentById } from '@/data/apartments'

export function ApartmentDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const [loading, setLoading] = useState(true)
  const apartment = id ? getApartmentById(id) : undefined

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(t)
  }, [id])

  if (loading) return <DetailSkeleton />

  if (!apartment) {
    return (
      <div className="container-app py-20 text-center">
        <h1 className="font-display text-4xl">Apartment not found</h1>
        <p className="mt-2 text-muted-foreground">This listing may have been removed.</p>
        <Button asChild className="mt-6">
          <Link to="/search">Back to search</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="pb-16">
      <div className="container-app py-8">
        <div className="mb-6">
          <h1 className="font-display text-4xl text-foreground sm:text-5xl">{apartment.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1 font-semibold text-foreground">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {apartment.rating.toFixed(2)}
            </span>
            <span>·</span>
            <span>{apartment.reviewCount} reviews</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {apartment.location}
            </span>
            <Badge variant="secondary">{apartment.type}</Badge>
          </div>
        </div>

        <ImageGallery images={apartment.images} name={apartment.name} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-3xl">About this stay</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{apartment.description}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-foreground">
                <span className="inline-flex items-center gap-2 rounded-xl bg-secondary px-3 py-2">
                  <Users className="h-4 w-4 text-primary" />
                  {apartment.guests} guests
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-secondary px-3 py-2">
                  <BedDouble className="h-4 w-4 text-primary" />
                  {apartment.bedrooms === 0 ? 'Studio' : `${apartment.bedrooms} bedrooms`}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-secondary px-3 py-2">
                  <Bath className="h-4 w-4 text-primary" />
                  {apartment.bathrooms} bathroom{apartment.bathrooms > 1 ? 's' : ''}
                </span>
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">Amenities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {apartment.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm"
                  >
                    <Wifi className="h-4 w-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-3xl">Meet your host</h2>
              <div className="mt-4 flex items-center gap-4 rounded-2xl border border-border p-5 shadow-soft">
                <img
                  src={apartment.host.avatar}
                  alt={apartment.host.name}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <p className="text-lg font-semibold">{apartment.host.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Hosting since {apartment.host.joinedYear} · {apartment.host.responseRate}% response rate
                  </p>
                  {apartment.host.isSuperhost && (
                    <Badge className="mt-2" variant="secondary">
                      Superhost
                    </Badge>
                  )}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">Reviews</h2>
              <div className="mt-4 grid gap-4">
                {apartment.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">Availability</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                This apartment is generally available for the next 90 days. Select your dates in the
                booking card to confirm open nights for your stay.
              </p>
            </section>
          </div>

          <BookingCard apartment={apartment} />
        </div>
      </div>
    </div>
  )
}
