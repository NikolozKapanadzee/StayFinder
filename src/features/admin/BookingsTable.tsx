import { useMemo, useState } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { toast } from 'sonner'
import type { Booking, BookingStatus } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useBookingStore } from '@/store/bookingStore'

const statusVariant: Record<BookingStatus, 'warning' | 'success' | 'destructive'> = {
  Pending: 'warning',
  Confirmed: 'success',
  Cancelled: 'destructive',
}

export function BookingsTable() {
  const bookings = useBookingStore((s) => s.bookings)
  const updateStatus = useBookingStore((s) => s.updateStatus)
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All')

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter
      const q = globalFilter.toLowerCase()
      const matchesSearch =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.apartmentName.toLowerCase().includes(q) ||
        b.bookingNumber.toLowerCase().includes(q)
      return matchesStatus && matchesSearch
    })
  }, [bookings, globalFilter, statusFilter])

  const columns = useMemo<ColumnDef<Booking>[]>(
    () => [
      {
        accessorKey: 'bookingNumber',
        header: 'Booking #',
        cell: ({ row }) => (
          <span className="font-mono text-xs font-semibold">{row.original.bookingNumber}</span>
        ),
      },
      {
        accessorKey: 'apartmentName',
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Apartment
            <ArrowUpDown className="h-3.5 w-3.5" />
          </Button>
        ),
      },
      {
        accessorKey: 'guestName',
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Guest
            <ArrowUpDown className="h-3.5 w-3.5" />
          </Button>
        ),
      },
      {
        accessorKey: 'checkIn',
        header: 'Check-in',
        cell: ({ row }) => formatDate(row.original.checkIn),
      },
      {
        accessorKey: 'checkOut',
        header: 'Check-out',
        cell: ({ row }) => formatDate(row.original.checkOut),
      },
      {
        accessorKey: 'guests',
        header: 'Guests',
      },
      {
        accessorKey: 'totalPrice',
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Price
            <ArrowUpDown className="h-3.5 w-3.5" />
          </Button>
        ),
        cell: ({ row }) => formatCurrency(row.original.totalPrice),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Badge variant={statusVariant[row.original.status]}>{row.original.status}</Badge>
            <Select
              value={row.original.status}
              onValueChange={(value) => {
                updateStatus(row.original.bookingNumber, value as BookingStatus)
                toast.success(`Status updated to ${value}`)
              }}
            >
              <SelectTrigger className="h-8 w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
      },
    ],
    [updateStatus],
  )

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 8 } },
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search guest or apartment..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as 'All' | BookingStatus)}
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All statuses</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Confirmed">Confirmed</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-white shadow-soft md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/80 text-left">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3 font-semibold text-foreground">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-12 text-center text-muted-foreground">
                    No bookings yet. New reservations will appear here.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="border-t border-border hover:bg-secondary/40">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-middle">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {table.getRowModel().rows.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center text-sm text-muted-foreground">
            No bookings yet.
          </div>
        ) : (
          table.getRowModel().rows.map((row) => {
            const b = row.original
            return (
              <article key={b.id} className="rounded-2xl border border-border bg-white p-4 shadow-soft">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-semibold text-primary">{b.bookingNumber}</p>
                    <p className="mt-1 font-semibold">{b.apartmentName}</p>
                    <p className="text-sm text-muted-foreground">{b.guestName}</p>
                  </div>
                  <Badge variant={statusVariant[b.status]}>{b.status}</Badge>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <span>In: {formatDate(b.checkIn)}</span>
                  <span>Out: {formatDate(b.checkOut)}</span>
                  <span>Guests: {b.guests}</span>
                  <span>Total: {formatCurrency(b.totalPrice)}</span>
                </div>
                <Select
                  value={b.status}
                  onValueChange={(value) => {
                    updateStatus(b.bookingNumber, value as BookingStatus)
                    toast.success(`Status updated to ${value}`)
                  }}
                >
                  <SelectTrigger className="mt-3 h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Confirmed">Confirmed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </article>
            )
          })
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
