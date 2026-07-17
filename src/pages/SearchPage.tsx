import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter } from 'lucide-react'
import { ApartmentCard } from '@/features/apartments/ApartmentCard'
import { FilterSidebar } from '@/features/apartments/FilterSidebar'
import { SearchForm } from '@/features/search/SearchForm'
import { EmptyState } from '@/components/shared/EmptyState'
import { ApartmentCardSkeleton } from '@/components/shared/LoadingStates'
import { Button } from '@/components/ui/button'
import { filterApartments } from '@/services/apartmentService'
import { useSearchStore } from '@/store/searchStore'

export function SearchPage() {
  const [params] = useSearchParams()
  const { filters, setFilters, resetFilters } = useSearchStore()
  const [loading, setLoading] = useState(true)
  const [mobileFilters, setMobileFilters] = useState(false)

  useEffect(() => {
    const destination = params.get('destination') ?? ''
    const checkIn = params.get('checkIn') ?? ''
    const checkOut = params.get('checkOut') ?? ''
    const guests = Number(params.get('guests') ?? '1')
    setFilters({
      destination,
      checkIn,
      checkOut,
      guests: Number.isFinite(guests) && guests > 0 ? guests : 1,
    })
  }, [params, setFilters])

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(timer)
  }, [filters])

  const results = useMemo(() => filterApartments(filters), [filters])

  return (
    <div className="bg-secondary/40 min-h-[70vh]">
      <div className="border-b border-border bg-white">
        <div className="container-app py-6">
          <h1 className="font-display text-4xl text-foreground">Search results</h1>
          <p className="mt-1 text-muted-foreground">
            {loading ? 'Finding stays...' : `${results.length} apartment${results.length === 1 ? '' : 's'} available`}
          </p>
          <div className="mt-5">
            <SearchForm variant="compact" />
          </div>
        </div>
      </div>

      <div className="container-app grid gap-8 py-8 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">
          <FilterSidebar />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <Button variant="outline" onClick={() => setMobileFilters(true)}>
              <Filter className="h-4 w-4" />
              Filters & sort
            </Button>
          </div>

          {mobileFilters && (
            <div className="fixed inset-0 z-50 bg-black/40 p-4 lg:hidden" onClick={() => setMobileFilters(false)}>
              <div
                className="ml-auto h-full max-w-sm overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <FilterSidebar onClose={() => setMobileFilters(false)} />
              </div>
            </div>
          )}

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ApartmentCardSkeleton key={i} />
              ))}
            </div>
          ) : results.length === 0 ? (
            <EmptyState
              title="No apartments found"
              description="Try adjusting your destination, dates, price range, or guest count."
              actionLabel="Clear filters"
              onAction={resetFilters}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((apt, i) => (
                <ApartmentCard key={apt.id} apartment={apt} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
