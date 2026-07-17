import { apartments } from '@/data/apartments'
import type { Apartment, SearchFilters } from '@/types'

export function filterApartments(filters: SearchFilters): Apartment[] {
  let results = [...apartments]

  if (filters.destination.trim()) {
    const q = filters.destination.trim().toLowerCase()
    results = results.filter(
      (apt) =>
        apt.city.toLowerCase().includes(q) ||
        apt.country.toLowerCase().includes(q) ||
        apt.location.toLowerCase().includes(q) ||
        apt.name.toLowerCase().includes(q),
    )
  }

  if (filters.guests > 0) {
    results = results.filter((apt) => apt.guests >= filters.guests)
  }

  results = results.filter(
    (apt) => apt.price >= filters.minPrice && apt.price <= filters.maxPrice,
  )

  if (filters.minRating > 0) {
    results = results.filter((apt) => apt.rating >= filters.minRating)
  }

  if (filters.type !== 'All') {
    results = results.filter((apt) => apt.type === filters.type)
  }

  if (filters.checkIn && filters.checkOut) {
    results = results.filter((apt) => {
      const start = new Date(filters.checkIn)
      const end = new Date(filters.checkOut)
      for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
        const iso = d.toISOString().slice(0, 10)
        if (!apt.availability.includes(iso)) return false
      }
      return true
    })
  }

  switch (filters.sortBy) {
    case 'price-asc':
      results.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      results.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      results.sort((a, b) => b.rating - a.rating)
      break
    case 'popularity':
    default:
      results.sort((a, b) => b.popularity - a.popularity)
      break
  }

  return results
}
