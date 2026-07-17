import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { format, parseISO } from 'date-fns'
import { CalendarIcon, MapPin, Minus, Plus, Search, Users } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { searchSchema, type SearchSchema } from '@/lib/validations'
import { cn, toISODate } from '@/lib/utils'
import { useSearchStore } from '@/store/searchStore'

interface SearchFormProps {
  variant?: 'hero' | 'compact'
  className?: string
}

export function SearchForm({ variant = 'hero', className }: SearchFormProps) {
  const navigate = useNavigate()
  const { filters, setFilters } = useSearchStore()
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
  } = useForm<SearchSchema>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      destination: filters.destination,
      checkIn: filters.checkIn,
      checkOut: filters.checkOut,
      guests: filters.guests || 1,
    },
  })

  const guests = watch('guests')

  const onSubmit = (data: SearchSchema) => {
    setFilters({
      destination: data.destination ?? '',
      checkIn: data.checkIn ?? '',
      checkOut: data.checkOut ?? '',
      guests: data.guests,
    })
    const params = new URLSearchParams()
    if (data.destination) params.set('destination', data.destination)
    if (data.checkIn) params.set('checkIn', data.checkIn)
    if (data.checkOut) params.set('checkOut', data.checkOut)
    params.set('guests', String(data.guests))
    navigate(`/search?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        'rounded-2xl bg-white shadow-card',
        variant === 'hero' ? 'p-4 sm:p-6' : 'p-4',
        className,
      )}
    >
      <div
        className={cn(
          'grid gap-4',
          variant === 'hero' ? 'lg:grid-cols-[1.4fr_1.6fr_auto_auto]' : 'md:grid-cols-2 lg:grid-cols-4',
        )}
      >
        <div className="space-y-2">
          <Label htmlFor="destination">Destination</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="destination"
              placeholder="City or neighborhood"
              className="pl-9"
              {...register('destination')}
            />
          </div>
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
                      {format(range.from, 'MMM d')} – {format(range.to, 'MMM d, yyyy')}
                    </>
                  ) : (
                    format(range.from, 'MMM d, yyyy')
                  )
                ) : (
                  'Check-in — Check-out'
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                selected={range}
                onSelect={(next) => {
                  setRange(next)
                  setValue('checkIn', next?.from ? toISODate(next.from) : '')
                  setValue('checkOut', next?.to ? toISODate(next.to) : '')
                }}
                numberOfMonths={2}
                disabled={{ before: new Date() }}
              />
            </PopoverContent>
          </Popover>
          {errors.checkOut && (
            <p className="text-xs text-destructive">{errors.checkOut.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Guests</Label>
          <div className="flex h-11 items-center justify-between rounded-xl border border-border px-3">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Decrease guests"
                onClick={() => setValue('guests', Math.max(1, guests - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-6 text-center text-sm font-semibold">{guests}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Increase guests"
                onClick={() => setValue('guests', Math.min(16, guests + 1))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className={cn('flex items-end', variant === 'compact' && 'md:col-span-2 lg:col-span-1')}>
          <Button type="submit" size="lg" className="w-full gap-2">
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>
      </div>
    </form>
  )
}
