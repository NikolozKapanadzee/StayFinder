import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { differenceInCalendarDays, format, parseISO } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date, pattern = 'MMM d, yyyy'): string {
  const value = typeof date === 'string' ? parseISO(date) : date
  return format(value, pattern)
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.max(differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)), 0)
}

export function generateBookingNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `SF-${stamp}-${random}`
}

export function toISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}
