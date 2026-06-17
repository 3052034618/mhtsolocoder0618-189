import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'

export type TagVariant = 'default' | 'primary' | 'outline'
export type TagSize = 'sm' | 'md'

interface TagProps extends HTMLAttributes<HTMLDivElement> {
  variant?: TagVariant
  size?: TagSize
  closable?: boolean
  onClose?: () => void
  children: ReactNode
}

export function Tag({
  variant = 'default',
  size = 'md',
  closable = false,
  onClose,
  children,
  className,
  ...props
}: TagProps) {
  const variantClasses: Record<TagVariant, string> = {
    default: 'bg-gray-100 text-gray-700',
    primary: 'bg-orange-50 text-orange-700',
    outline: 'border border-gray-300 bg-white text-gray-700',
  }

  const sizeClasses: Record<TagSize, string> = {
    sm: 'h-6 px-2 text-xs gap-1',
    md: 'h-7 px-3 text-sm gap-1.5',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full font-medium transition',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {closable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onClose?.()
          }}
          className="rounded-full p-0.5 text-gray-400 transition hover:bg-gray-200 hover:text-gray-600"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  )
}
