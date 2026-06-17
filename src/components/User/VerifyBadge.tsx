import { useState } from 'react'
import { ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export type VerifyType = 'idCard' | 'address'

interface VerifyBadgeProps {
  type: VerifyType
  verified?: boolean
  className?: string
}

export function VerifyBadge({ type, verified = true, className }: VerifyBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  const config = {
    idCard: {
      icon: ShieldCheck,
      label: '身份认证',
      tooltip: verified ? '已完成身份证实名认证' : '未完成身份认证',
    },
    address: {
      icon: MapPin,
      label: '地址认证',
      tooltip: verified ? '已完成地址认证' : '未完成地址认证',
    },
  }

  const { icon: Icon, label, tooltip } = config[type]

  if (!verified) {
    return null
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div
        className={cn(
          'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
          verified
            ? 'bg-green-50 text-green-700'
            : 'bg-gray-100 text-gray-500',
          className,
        )}
      >
        {verified ? (
          <CheckCircle2 className="h-3 w-3" />
        ) : (
          <Icon className="h-3 w-3" />
        )}
        <span>{label}</span>
      </div>
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg">
          {tooltip}
          <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  )
}
