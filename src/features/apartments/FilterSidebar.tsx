import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { apartmentTypes, useSearchStore } from '@/store/searchStore'
import type { ApartmentType, SearchFilters } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface FilterSidebarProps {
  onClose?: () => void
}

export function FilterSidebar({ onClose }: FilterSidebarProps) {
  const { filters, setFilters, resetFilters } = useSearchStore()

  const update = (partial: Partial<SearchFilters>) => {
    setFilters(partial)
  }

  return (
    <aside className="space-y-6 rounded-2xl border border-border bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filters
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            resetFilters()
            onClose?.()
          }}
        >
          Reset
        </Button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Price range</Label>
          <span className="text-xs text-muted-foreground">
            {formatCurrency(filters.minPrice)} – {formatCurrency(filters.maxPrice)}
          </span>
        </div>
        <Slider
          min={0}
          max={1000}
          step={25}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([minPrice, maxPrice]) => update({ minPrice, maxPrice })}
        />
      </div>

      <div className="space-y-2">
        <Label>Minimum rating</Label>
        <Select
          value={String(filters.minRating)}
          onValueChange={(v) => update({ minRating: Number(v) })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Any rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any rating</SelectItem>
            <SelectItem value="4">4.0+</SelectItem>
            <SelectItem value="4.5">4.5+</SelectItem>
            <SelectItem value="4.8">4.8+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Guests</Label>
        <Select
          value={String(filters.guests)}
          onValueChange={(v) => update({ guests: Number(v) })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6, 8].map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}+ guests
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Apartment type</Label>
        <Select
          value={filters.type}
          onValueChange={(v) => update({ type: v as ApartmentType | 'All' })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {apartmentTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Sort by</Label>
        <Select
          value={filters.sortBy}
          onValueChange={(v) =>
            update({ sortBy: v as SearchFilters['sortBy'] })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popularity">Popularity</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {onClose && (
        <Button className="w-full lg:hidden" onClick={onClose}>
          Apply filters
        </Button>
      )}
    </aside>
  )
}
