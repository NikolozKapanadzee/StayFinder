import { Skeleton } from '@/components/ui/skeleton'

export function ApartmentCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <div className="flex justify-between pt-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="container-app py-10">
      <Skeleton className="mb-6 h-10 w-64" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ApartmentCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="container-app py-8">
      <Skeleton className="mb-6 h-8 w-80" />
      <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
        <Skeleton className="aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:h-full" />
        <Skeleton className="aspect-[4/3]" />
        <Skeleton className="aspect-[4/3]" />
        <Skeleton className="aspect-[4/3]" />
        <Skeleton className="aspect-[4/3]" />
      </div>
    </div>
  )
}
