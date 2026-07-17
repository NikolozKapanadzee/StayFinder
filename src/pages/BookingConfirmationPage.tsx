import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useBookingStore } from '@/store/bookingStore'

export function BookingConfirmationPage() {
  const [params] = useSearchParams()
  const ref = params.get('ref')
  const getBookingByNumber = useBookingStore((s) => s.getBookingByNumber)
  const lastBookingNumber = useBookingStore((s) => s.lastBookingNumber)

  const booking = useMemo(() => {
    const number = ref || lastBookingNumber
    return number ? getBookingByNumber(number) : undefined
  }, [ref, lastBookingNumber, getBookingByNumber])

  if (!booking) {
    return (
      <div className="container-app py-20 text-center">
        <h1 className="font-display text-4xl">No booking found</h1>
        <p className="mt-2 text-muted-foreground">
          We couldn&apos;t locate that confirmation. Try booking again.
        </p>
        <Button asChild className="mt-6">
          <Link to="/search">Browse apartments</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-secondary/50 py-16">
      <div className="container-app mx-auto max-w-2xl">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          className="mb-8 flex flex-col items-center text-center"
        >
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-success">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="font-display text-4xl text-foreground sm:text-5xl">Booking confirmed!</h1>
          <p className="mt-3 text-muted-foreground">
            Your stay is reserved. A confirmation has been saved to this device.
          </p>
        </motion.div>

        <Card className="overflow-hidden shadow-card">
          <img
            src={booking.apartmentImage}
            alt={booking.apartmentName}
            className="h-48 w-full object-cover"
          />
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Booking number
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-primary">{booking.bookingNumber}</p>
            </div>
            <Separator />
            <Detail label="Apartment" value={booking.apartmentName} />
            <Detail label="Guest" value={booking.guestName} />
            <Detail label="Email" value={booking.guestEmail} />
            <Detail label="Check-in" value={formatDate(booking.checkIn)} />
            <Detail label="Check-out" value={formatDate(booking.checkOut)} />
            <Detail label="Guests" value={String(booking.guests)} />
            <Detail
              label="Total"
              value={`${formatCurrency(booking.totalPrice)} (${booking.nights} night${booking.nights > 1 ? 's' : ''})`}
            />
            <Detail label="Status" value={booking.status} />
          </CardContent>
        </Card>

        <div className="mt-8 flex justify-center">
          <Button asChild size="lg">
            <Link to="/">
              <Home className="h-4 w-4" />
              Return Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  )
}
