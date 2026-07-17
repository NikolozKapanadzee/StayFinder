export type ApartmentType =
  | 'Studio'
  | 'Apartment'
  | 'Loft'
  | 'Penthouse'
  | 'Villa'
  | 'Townhouse'

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled'

export interface Review {
  id: string
  author: string
  avatar: string
  rating: number
  comment: string
  date: string
}

export interface Host {
  name: string
  avatar: string
  joinedYear: number
  responseRate: number
  isSuperhost: boolean
}

export interface Apartment {
  id: string
  name: string
  location: string
  city: string
  country: string
  description: string
  shortDescription: string
  price: number
  rating: number
  reviewCount: number
  amenities: string[]
  images: string[]
  reviews: Review[]
  guests: number
  bedrooms: number
  bathrooms: number
  type: ApartmentType
  availability: string[]
  host: Host
  popularity: number
  featured?: boolean
}

export interface SearchFilters {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
  minPrice: number
  maxPrice: number
  minRating: number
  type: ApartmentType | 'All'
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'popularity'
}

export interface Booking {
  id: string
  bookingNumber: string
  apartmentId: string
  apartmentName: string
  apartmentImage: string
  guestName: string
  guestEmail: string
  checkIn: string
  checkOut: string
  guests: number
  nights: number
  pricePerNight: number
  totalPrice: number
  status: BookingStatus
  createdAt: string
}

export interface BookingFormValues {
  guestName: string
  guestEmail: string
  checkIn: string
  checkOut: string
  guests: number
  specialRequests?: string
}

export interface AdminSession {
  email: string
  loggedInAt: string
}
