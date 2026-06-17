import { cn } from '@/lib/utils'

interface CreditBadgeProps {
  score: number
  maxScore?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function CreditBadge({
  score,
  maxScore = 100,
  size = 'md',
  className,
}: CreditBadgeProps) {
  const percentage = Math.min(Math.max((score / maxScore) * 100, 0), 100)

  const getLevel = (score: number): { label: string; color: string } => {
    if (score >= 90) return { label: '优秀', color: 'text-green-600' }
    if (score >= 75) return { label: '良好', color: 'text-blue-600' }
    if (score >= 60) return { label: '一般', color: 'text-yellow-600' }
    return { label: '待提升', color: 'text-red-600' }
  }

  const getStrokeColor = (score: number): string => {
    if (score >= 90) return '#16a34a'
    if (score >= 75) return '#2563eb'
    if (score >= 60) return '#ca8a04'
    return '#dc2626'
  }

  const level = getLevel(score)

  const sizeConfig = {
    sm: { svgSize: 48, strokeWidth: 4, fontSize: 'text-sm', labelSize: 'text-[10px]' },
    md: { svgSize: 64, strokeWidth: 5, fontSize: 'text-lg', labelSize: 'text-xs' },
    lg: { svgSize: 80, strokeWidth: 6, fontSize: 'text-xl', labelSize: 'text-sm' },
  }

  const { svgSize, strokeWidth, fontSize, labelSize } = sizeConfig[size]
  const radius = (svgSize - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div
      className={cn('flex flex-col items-center justify-center', className)}
      style={{ width: svgSize, height: svgSize }}
    >
      <div className="relative" style={{ width: svgSize, height: svgSize }}>
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke={getStrokeColor(score)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('font-bold', fontSize)}>{score}</span>
          <span className={cn('font-medium', level.color, labelSize)}>{level.label}</span>
        </div>
      </div>
    </div>
  )
}
