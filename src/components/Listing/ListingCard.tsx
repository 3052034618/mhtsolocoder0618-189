import { Link } from 'react-router-dom'
import { Users, Star, Gift } from 'lucide-react'
import type { Listing } from '@/types'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/User/Avatar'
import { Badge } from '@/components/Common/Badge'

interface ListingCardProps {
  listing: Listing
  className?: string
}

export function ListingCard({ listing, className }: ListingCardProps) {
  return (
    <Link
      to={`/listings/${listing.id}`}
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={listing.coverImage}
          alt={listing.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge variant="primary" size="sm">
            {listing.city}
          </Badge>
          {listing.type === 'couch' && (
            <Badge variant="success" size="sm">
              <Gift className="mr-1 h-3 w-3" />
              免费
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-gray-900 transition group-hover:text-orange-500">
          {listing.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>可住 {listing.maxGuests} 人</span>
          </div>
          {listing.reviewCount > 0 && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium text-gray-900">
                {listing.rating.toFixed(1)}
              </span>
              <span>({listing.reviewCount})</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar src={listing.host.avatar} name={listing.host.nickname} size="xs" />
            <span className="text-sm text-gray-600">{listing.host.nickname}</span>
          </div>
          {listing.type !== 'couch' && (
            <div className="text-right">
              <span className="text-sm text-gray-500">互助</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
