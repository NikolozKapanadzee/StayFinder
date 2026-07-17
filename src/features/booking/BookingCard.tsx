import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { format, parseISO } from 'date-fns'
import { CalendarIcon, Minus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import type { DateRange } from 'react-day-picker'
import type { Apartment } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { bookingSchema, type BookingSchema } from '@/lib/validations'
import { cn, formatCurrency, nightsBetween, toISODate } from '@/lib/utils'
import { useBookingStore } from '@/store/bookingStore'
import { useSearchStore } from '@/store/searchStore'

interface BookingCardProps {
  apartment: Apartment
}

export function BookingCard({ apartment }: BookingCardProps) {
  const navigate = useNavigate()
  const createBooking = useBookingStore((s) => s.createBooking)
  const { filters } = useSearchStore()
  const [submitting, setSubmitting] = useState(false)
  const [range, setRange] = useState<DateRange | undefined>(() => {
    if (filters.checkIn && filters.checkOut) {
      return { from: parseISO(filters.checkIn), to: parseISO(filters.checkOut) }
    }
    return undefined
  })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingSchema>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guestName: '',
      guestEmail: '',
      checkIn: filters.checkIn || '',
      checkOut: filters.checkOut || '',
      guests: Math.min(Math.max(filters.guests || 1, 1), apartment.guests),
      specialRequests: '',
    },
  })

  const checkIn = watch('checkIn')
  const checkOut = watch('checkOut')
  const guests = watch('guests')
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0
  const total = nights * apartment.price

  useEffect(() => {
    setValue('guests', Math.min(guests, apartment.guests))
  }, [apartment.guests, guests, setValue])

  const onSubmit = async (data: BookingSchema) => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 600))
    const booking = createBooking(apartment.id, data)
    setSubmitting(false)

    if (!booking) {
      toast.error('Unable to create booking. Please check your dates.')
      return
    }

    toast.success('Booking reserved successfully!')
    navigate(`/booking-confirmation?ref=${booking.bookingNumber}`)
  }

  return (
    <aside className="sticky top-24 rounded-2xl border border-border bg-white p-6 shadow-card">
      <div className="mb-5 flex items-end justify-between">
        <p>
          <span className="text-2xl font-bold text-foreground">
            {formatCurrency(apartment.price)}
          </span>
          <span className="text-muted-foreground"> / night</span>
        </p>
        <p className="text-sm text-muted-foreground">Up to {apartment.guests} guests</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="guestName">Guest name</Label>
          <Input id="guestName" placeholder="Full name" {...register('guestName')} />
          {errors.guestName && (
            <p className="text-xs text-destructive">{errors.guestName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="guestEmail">Email</Label>
          <Input
            id="guestEmail"
            type="email"
            placeholder="you@example.com"
            {...register('guestEmail')}
          />
          {errors.guestEmail && (
            <p className="text-xs text-destructive">{errors.guestEmail.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Dates</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  'h-11 w-full justify-start font-normal',
                  !range?.from && 'text-muted-foreground',
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {range?.from ? (
                  range.to ? (
                    <>
                      {format(range.from, 'MMM d')} – {format(range.to, 'MMM d')}
                    </>
                  ) : (
                    format(range.from, 'MMM d, yyyy')
                  )
                ) : (
                  'Select dates'
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="range"
                selected={range}
                onSelect={(next) => {
                  setRange(next)
                  setValue('checkIn', next?.from ? toISODate(next.from) : '', {
                    shouldValidate: true,
                  })
                  setValue('checkOut', next?.to ? toISODate(next.to) : '', {
                    shouldValidate: true,
                  })
                }}
                numberOfMonths={1}
                disabled={{ before: new Date() }}
              />
            </PopoverContent>
          </Popover>
          {(errors.checkIn || errors.checkOut) && (
            <p className="text-xs text-destructive">
              {errors.checkOut?.message || errors.checkIn?.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Guests</Label>
          <div className="flex h-11 items-center justify-between rounded-xl border border-border px-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setValue('guests', Math.max(1, guests - 1), { shouldValidate: true })}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="text-sm font-semibold">
              {guests} guest{guests > 1 ? 's' : ''}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() =>
                setValue('guests', Math.min(apartment.guests, guests + 1), {
                  shouldValidate: true,
                })
              }
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {errors.guests && (
            <p className="text-xs text-destructive">{errors.guests.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialRequests">Special requests (optional)</Label>
          <textarea
            id="specialRequests"
            rows={3}
            className="w-full rounded-xl border border-border px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            placeholder="Early check-in, accessibility needs..."
            {...register('specialRequests')}
          />
        </div>

        {nights > 0 && (
          <div className="space-y-2 rounded-xl bg-secondary p-4 text-sm">
            <div className="flex justify-between">
              <span>
                {formatCurrency(apartment.price)} × {nights} night{nights > 1 ? 's' : ''}
              </span>
              <span>{formatCurrency(total)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-semibold text-foreground">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? 'Reserving...' : 'Reserve'}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          You won&apos;t be charged yet. Confirmation is instant.
        </p>
      </form>
    </aside>
  )
}
