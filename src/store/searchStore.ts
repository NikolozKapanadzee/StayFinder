import { create } from 'zustand'
import type { ApartmentType, SearchFilters } from '@/types'

interface SearchState {
  filters: SearchFilters
  setFilters: (partial: Partial<SearchFilters>) => void
  resetFilters: () => void
}

const defaultFilters: SearchFilters = {
  destination: '',
  checkIn: '',
  checkOut: '',
  guests: 1,
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
  type: 'All',
  sortBy: 'popularity',
}

export const useSearchStore = create<SearchState>((set) => ({
  filters: defaultFilters,
  setFilters: (partial) =>
    set((state) => ({
      filters: { ...state.filters, ...partial },
    })),
  resetFilters: () => set({ filters: defaultFilters }),
}))

export const apartmentTypes: Array<ApartmentType | 'All'> = [
  'All',
  'Studio',
  'Apartment',
  'Loft',
  'Penthouse',
  'Villa',
  'Townhouse',
]
