import { z } from 'zod'

export const bookingSchema = z
  .object({
    guestName: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(80, 'Name is too long'),
    guestEmail: z.string().email('Enter a valid email address'),
    checkIn: z.string().min(1, 'Check-in date is required'),
    checkOut: z.string().min(1, 'Check-out date is required'),
    guests: z
      .number({ error: 'Guest count is required' })
      .int()
      .min(1, 'At least 1 guest is required')
      .max(16, 'Maximum 16 guests'),
    specialRequests: z.string().max(500).optional(),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: 'Check-out must be after check-in',
    path: ['checkOut'],
  })

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

export const searchSchema = z
  .object({
    destination: z.string().optional(),
    checkIn: z.string().optional(),
    checkOut: z.string().optional(),
    guests: z.number().int().min(1).max(16),
  })
  .refine(
    (data) => {
      if (!data.checkIn || !data.checkOut) return true
      return data.checkOut > data.checkIn
    },
    {
      message: 'Check-out must be after check-in',
      path: ['checkOut'],
    },
  )

export type BookingSchema = z.infer<typeof bookingSchema>
export type LoginSchema = z.infer<typeof loginSchema>
export type SearchSchema = z.infer<typeof searchSchema>
