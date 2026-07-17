import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Booking, BookingFormValues, BookingStatus } from '@/types'
import { generateBookingNumber, nightsBetween } from '@/lib/utils'
import { getApartmentById } from '@/data/apartments'

interface BookingState {
  bookings: Booking[]
  lastBookingNumber: string | null
  createBooking: (apartmentId: string, values: BookingFormValues) => Booking | null
  updateStatus: (bookingNumber: string, status: BookingStatus) => void
  getBookingByNumber: (bookingNumber: string) => Booking | undefined
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      lastBookingNumber: null,
      createBooking: (apartmentId, values) => {
        const apartment = getApartmentById(apartmentId)
        if (!apartment) return null

        const nights = nightsBetween(values.checkIn, values.checkOut)
        if (nights <= 0) return null

        const booking: Booking = {
          id: crypto.randomUUID(),
          bookingNumber: generateBookingNumber(),
          apartmentId: apartment.id,
          apartmentName: apartment.name,
          apartmentImage: apartment.images[0],
          guestName: values.guestName,
          guestEmail: values.guestEmail,
          checkIn: values.checkIn,
          checkOut: values.checkOut,
          guests: values.guests,
          nights,
          pricePerNight: apartment.price,
          totalPrice: apartment.price * nights,
          status: 'Pending',
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          bookings: [booking, ...state.bookings],
          lastBookingNumber: booking.bookingNumber,
        }))

        return booking
      },
      updateStatus: (bookingNumber, status) => {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.bookingNumber === bookingNumber ? { ...b, status } : b,
          ),
        }))
      },
      getBookingByNumber: (bookingNumber) =>
        get().bookings.find((b) => b.bookingNumber === bookingNumber),
    }),
    {
      name: 'stayfinder-bookings',
    },
  ),
)
