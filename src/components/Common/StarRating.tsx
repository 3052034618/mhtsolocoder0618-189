import { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  value: number
  max?: number
  readOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  onChange?: (value: number) => void
  className?: string
}

export function StarRating({
  value,
  max = 5,
  readOnly = false,
  size = 'md',
  showValue = false,
  onChange,
  className,
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null)

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }

  const displayValue = hoverValue !== null ? hoverValue : value

  const handleClick = (index: number) => {
    if (!readOnly && onChange) {
      onChange(index)
    }
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: max }, (_, i) => i + 1).map((star) => {
          const filled = star <= Math.floor(displayValue)
          const halfFilled = !filled && star - 0.5 <= displayValue

          return (
            <button
              key={star}
              type="button"
              disabled={readOnly}
              onClick={() => handleClick(star)}
              onMouseEnter={() => !readOnly && setHoverValue(star)}
              onMouseLeave={() => !readOnly && setHoverValue(null)}
              className={cn(
                'relative',
                !readOnly && 'cursor-pointer transition-transform hover:scale-110',
                readOnly && 'cursor-default',
              )}
            >
              <Star
                className={cn(
                  sizeClasses[size],
                  filled || halfFilled
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300',
                )}
              />
              {halfFilled && (
                <Star
                  className={cn(
                    sizeClasses[size],
                    'absolute inset-0 text-yellow-400 fill-yellow-400',
                  )}
                  style={{ clipPath: 'inset(0 50% 0 0)' }}
                />
              )}
            </button>
          )
        })}
      </div>
      {showValue && (
        <span className="ml-1 text-sm font-medium text-gray-600">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  )
}
