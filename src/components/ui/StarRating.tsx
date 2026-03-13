import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface StarRatingProps {
  rating: number
  max?: number
  size?: number
  className?: string
  showValue?: boolean
}

export function StarRating({ rating, max = 5, size = 14, className, showValue }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating)
          const partial = !filled && i < rating

          return (
            <span key={i} className="relative">
              <Star
                size={size}
                className="text-white/10 fill-white/10"
              />
              {(filled || partial) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: partial ? `${(rating % 1) * 100}%` : "100%" }}
                >
                  <Star
                    size={size}
                    className="text-amber-400 fill-amber-400"
                  />
                </span>
              )}
            </span>
          )
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-qf-gray-400 ml-0.5">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
