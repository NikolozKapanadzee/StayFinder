import { Star } from 'lucide-react'
import type { Review } from '@/types'
import { formatDate } from '@/lib/utils'

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-white p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <img
          src={review.avatar}
          alt={review.author}
          className="h-11 w-11 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-foreground">{review.author}</p>
          <p className="text-xs text-muted-foreground">{formatDate(review.date)}</p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-sm font-semibold">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {review.rating}.0
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
    </article>
  )
}
