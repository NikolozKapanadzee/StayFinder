import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Building2,
  CalendarCheck,
  DollarSign,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
} from 'lucide-react'
import { BookingsTable } from '@/features/admin/BookingsTable'
import { StatCard } from '@/components/shared/StatCard'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'
import { useBookingStore } from '@/store/bookingStore'

export function AdminDashboardPage() {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)
  const session = useAuthStore((s) => s.session)
  const bookings = useBookingStore((s) => s.bookings)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const stats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'Confirmed').length
    const pending = bookings.filter((b) => b.status === 'Pending').length
    const revenue = bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + b.totalPrice, 0)
    const guests = bookings.reduce((sum, b) => sum + b.guests, 0)
    return { confirmed, pending, revenue, guests, total: bookings.length }
  }, [bookings])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const sidebar = (
    <aside className="flex h-full w-64 flex-col bg-primary text-white">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-5">
        <Building2 className="h-6 w-6 text-accent-light" />
        <div>
          <p className="font-display text-xl">StayFinder</p>
          <p className="text-xs text-white/60">Admin Console</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-medium">
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white"
        >
          <Building2 className="h-4 w-4" />
          View site
        </Link>
      </nav>
      <div className="border-t border-white/10 p-4">
        <p className="truncate text-xs text-white/60">{session?.email}</p>
        <Button
          variant="ghost"
          className="mt-2 w-full justify-start text-white hover:bg-white/10 hover:text-white"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Log out
        </Button>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-secondary/60">
      <div className="hidden lg:block">{sidebar}</div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-white px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div>
              <h1 className="font-display text-2xl text-foreground">Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage bookings and stay status</p>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total bookings" value={stats.total} icon={CalendarCheck} />
            <StatCard
              title="Confirmed"
              value={stats.confirmed}
              icon={Users}
              trend={`${stats.pending} pending`}
            />
            <StatCard title="Guests hosted" value={stats.guests} icon={Users} />
            <StatCard title="Revenue" value={formatCurrency(stats.revenue)} icon={DollarSign} />
          </div>

          <section className="rounded-2xl border border-border bg-white p-4 shadow-soft sm:p-6">
            <div className="mb-4">
              <h2 className="font-sans text-lg font-semibold">Bookings</h2>
              <p className="text-sm text-muted-foreground">
                Search, filter, sort, and update booking status.
              </p>
            </div>
            <BookingsTable />
          </section>
        </div>
      </div>
    </div>
  )
}
