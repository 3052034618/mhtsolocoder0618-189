import { Link } from 'react-router-dom'
import type { User } from '@/types'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { VerifyBadge } from './VerifyBadge'
import { CreditBadge } from './CreditBadge'

interface UserCardProps {
  user: User
  className?: string
}

export function UserCard({ user, className }: UserCardProps) {
  return (
    <Link
      to={`/users/${user.id}`}
      className={cn(
        'flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-orange-200 hover:shadow-md',
        className,
      )}
    >
      <Avatar src={user.avatar} name={user.nickname} size="lg" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-base font-semibold text-gray-900">
            {user.nickname}
          </h3>
          {user.idCardVerified && (
            <VerifyBadge type="idCard" verified={user.idCardVerified} />
          )}
          {user.addressVerified && (
            <VerifyBadge type="address" verified={user.addressVerified} />
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <span>入住 {user.totalStays} 次</span>
            <span>·</span>
            <span>接待 {user.totalHostings} 次</span>
          </div>
          {user.reviewCount > 0 && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <span className="font-medium text-yellow-500">★</span>
              <span>{user.reviewRating.toFixed(1)}</span>
              <span>({user.reviewCount})</span>
            </div>
          )}
        </div>

        {user.bio && (
          <p className="mt-2 line-clamp-1 text-sm text-gray-600">{user.bio}</p>
        )}
      </div>

      <CreditBadge score={user.creditScore} size="sm" />
    </Link>
  )
}
