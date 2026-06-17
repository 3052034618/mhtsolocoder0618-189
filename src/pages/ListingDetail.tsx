import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
  MapPin,
  Users,
  Bed,
  BedDouble,
  Bath,
  Calendar,
  Star,
  ShieldCheck,
  PawPrint,
  Cigarette,
  Clock,
  MessageSquare,
  ChevronRight,
  Wifi,
  ChefHat,
  Car,
  Snowflake,
  Flame,
  Tv,
  Waves,
  Dumbbell,
  ArrowUpDown,
  Laptop,
  Mountain,
  Bath as BathIcon,
  Info,
  User as UserIcon,
  MessageCircle,
  Navigation,
} from 'lucide-react'
import type { Listing, Review } from '@/types'
import { ImageGallery } from '@/components/Listing/ImageGallery'
import { UserCard } from '@/components/User/UserCard'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { StarRating } from '@/components/Common/StarRating'
import { Badge } from '@/components/Common/Badge'
import { Avatar } from '@/components/User/Avatar'
import { Tag } from '@/components/Common/Tag'
import { api } from '@/utils/api'
import { formatDate, getAmenityName, getListingTypeName } from '@/utils/format'
import { cn } from '@/lib/utils'

type TabType = 'info' | 'host' | 'reviews' | 'location'

const AMENITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  kitchen: ChefHat,
  parking: Car,
  ac: Snowflake,
  heating: Flame,
  washer: Waves,
  tv: Tv,
  pool: Waves,
  gym: Dumbbell,
  elevator: ArrowUpDown,
  workspace: Laptop,
  pet: PawPrint,
  smoke: Cigarette,
  bbq: Flame,
  balcony: Mountain,
  hot_tub: BathIcon,
}

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState<TabType>('info')

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)
  const [listing, setListing] = useState<Listing | null>(null)
  const [listingReviews, setListingReviews] = useState<Review[]>([])

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return
      setLoading(true)
      try {
        const [listingData, reviewsData] = await Promise.all([
          api.get<Listing>(`/listings/${id}`),
          api.get<Review[]>(`/listings/${id}/reviews`),
        ])
        setListing(listingData)
        setListingReviews(reviewsData.filter((r) => listingData && r.fromUserId !== listingData.hostId))
      } catch (error) {
        console.error('Failed to fetch listing detail:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const getReviewAuthor = (userId: string) => {
    const review = listingReviews.find((r) => r.fromUserId === userId)
    return review?.fromUser
  }

  const ratingBreakdown =
    listingReviews.length > 0
      ? {
          cleanliness:
            listingReviews.reduce((sum, r) => sum + (r.cleanliness || 0), 0) / listingReviews.length,
          accuracy:
            listingReviews.reduce((sum, r) => sum + (r.accuracy || 0), 0) / listingReviews.length,
          communication:
            listingReviews.reduce((sum, r) => sum + (r.communication || 0), 0) / listingReviews.length,
          location:
            listingReviews.reduce((sum, r) => sum + (r.location || 0), 0) / listingReviews.length,
        }
      : null

  const handleSubmit = () => {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      alert('申请已提交，请等待房东确认')
    }, 1000)
  }

  const tabs: { id: TabType; label: string }[] = [
    { id: 'info', label: '房源介绍' },
    { id: 'host', label: '房东信息' },
    { id: 'reviews', label: `评价 ${listingReviews.length > 0 ? `(${listingReviews.length})` : ''}` },
    { id: 'location', label: '位置' },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="animate-pulse">
            <div className="aspect-[16/9] rounded-2xl bg-gray-200 mb-6" />
            <div className="h-8 w-1/2 bg-gray-200 rounded mb-4" />
            <div className="h-4 w-1/3 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!listing) {
    return <div className="p-8 text-center text-gray-500">房源不存在</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <ImageGallery images={listing.images} className="mb-6" />

        <div className="sticky top-0 z-20 -mx-4 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm">
          <div className="flex gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'whitespace-nowrap border-b-2 pb-2 text-sm font-medium transition',
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 min-w-0">
            <div id="info">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="primary">{getListingTypeName(listing.type)}</Badge>
                    {listing.type === 'couch' && (
                      <Badge variant="success">免费住宿</Badge>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    {listing.title}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.address}</span>
                    </div>
                    {listing.reviewCount > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-gray-900">
                          {listing.rating.toFixed(1)}
                        </span>
                        <span>({listing.reviewCount} 条评价)</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:grid-cols-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{listing.maxGuests}</div>
                    <div className="text-xs text-gray-500">可住人数</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                    <Bed className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{listing.bedrooms}</div>
                    <div className="text-xs text-gray-500">卧室</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                    <BedDouble className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{listing.beds}</div>
                    <div className="text-xs text-gray-500">床位</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                    <Bath className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{listing.bathrooms}</div>
                    <div className="text-xs text-gray-500">卫生间</div>
                  </div>
                </div>
              </div>

              <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">设施</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {listing.amenities.map((amenityId) => {
                    const IconComponent = AMENITY_ICONS[amenityId] || Info
                    return (
                      <div key={amenityId} className="flex items-center gap-2 text-sm text-gray-700">
                        <IconComponent className="h-4 w-4 text-gray-500" />
                        {getAmenityName(amenityId)}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">房源描述</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
                  {listing.description}
                </p>
              </div>

              <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">入住规则</h2>
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">入住时间</div>
                        <div className="text-xs text-gray-500">{listing.rules.checkInTime} 后</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-500">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">退房时间</div>
                        <div className="text-xs text-gray-500">{listing.rules.checkOutTime} 前</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <div
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm',
                        listing.rules.petsAllowed
                          ? 'bg-green-50 text-green-700'
                          : 'bg-gray-100 text-gray-500',
                      )}
                    >
                      <PawPrint className="h-4 w-4" />
                      {listing.rules.petsAllowed ? '允许宠物' : '不允许宠物'}
                    </div>
                    <div
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm',
                        listing.rules.smokingAllowed
                          ? 'bg-green-50 text-green-700'
                          : 'bg-gray-100 text-gray-500',
                      )}
                    >
                      <Cigarette className="h-4 w-4" />
                      {listing.rules.smokingAllowed ? '允许吸烟' : '禁止吸烟'}
                    </div>
                  </div>

                  {listing.rules.additionalRules && (
                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="text-sm font-medium text-gray-900">其他规则</div>
                      <div className="mt-1 text-sm text-gray-600">{listing.rules.additionalRules}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div id="host" className="mb-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">房东信息</h2>
              <UserCard user={listing.host} />
            </div>

            <div id="reviews" className="mb-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">评价</h2>

              {listingReviews.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                    <Star className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-gray-500">暂无评价</p>
                </div>
              ) : (
                <>
                  <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                    <div className="mb-5 flex flex-wrap items-center gap-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900">
                          {listing.rating.toFixed(1)}
                        </div>
                        <StarRating value={listing.rating} readOnly size="sm" className="mt-1 justify-center" />
                        <div className="mt-1 text-xs text-gray-500">{listing.reviewCount} 条评价</div>
                      </div>

                      {ratingBreakdown && (
                        <div className="flex-1 space-y-2">
                          {[
                            { label: '清洁度', value: ratingBreakdown.cleanliness },
                            { label: '准确性', value: ratingBreakdown.accuracy },
                            { label: '沟通', value: ratingBreakdown.communication },
                            { label: '位置', value: ratingBreakdown.location },
                          ].map((item) => (
                            <div key={item.label} className="flex items-center gap-3">
                              <span className="w-16 text-xs text-gray-500">{item.label}</span>
                              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                                <div
                                  className="h-full rounded-full bg-yellow-400"
                                  style={{ width: `${(item.value / 5) * 100}%` }}
                                />
                              </div>
                              <span className="w-8 text-xs font-medium text-gray-700">
                                {item.value.toFixed(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {listingReviews.map((review) => {
                      const author = getReviewAuthor(review.fromUserId)
                      return (
                        <div key={review.id} className="rounded-xl border border-gray-200 bg-white p-5">
                          <div className="flex items-start gap-3">
                            <Avatar
                              src={author?.avatar}
                              name={author?.nickname}
                              size="md"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-medium text-gray-900">
                                  {author?.nickname || '匿名用户'}
                                </span>
                                <StarRating value={review.rating} readOnly size="sm" />
                                <span className="text-xs text-gray-400">
                                  {formatDate(review.createdAt, 'relative')}
                                </span>
                              </div>
                              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                {review.comment}
                              </p>
                              {review.images && review.images.length > 0 && (
                                <div className="mt-3 flex gap-2">
                                  {review.images.map((img, idx) => (
                                    <img
                                      key={idx}
                                      src={img}
                                      alt={`评价图片 ${idx + 1}`}
                                      className="h-20 w-20 rounded-lg object-cover"
                                    />
                                  ))}
                                </div>
                              )}
                              {review.reply && (
                                <div className="mt-3 rounded-lg bg-gray-50 p-3">
                                  <div className="text-xs font-medium text-gray-500">房东回复</div>
                                  <p className="mt-1 text-sm text-gray-600">{review.reply}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </>
              )}
            </div>

            <div id="location" className="mb-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">位置</h2>
              <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                <div className="flex h-64 items-center justify-center bg-gradient-to-br from-blue-100 to-green-100">
                  <div className="text-center text-gray-500">
                    <Navigation className="mx-auto mb-2 h-10 w-10" />
                    <p className="text-sm">{listing.city} · {listing.address}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      经纬度: {listing.latitude.toFixed(4)}, {listing.longitude.toFixed(4)}
                    </p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">{listing.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full shrink-0 lg:w-80">
            <div className="sticky top-24 space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">立即申请</h3>

              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">入住日期</label>
                  <Input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    prefixIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">退房日期</label>
                  <Input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    prefixIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    入住人数（最多 {listing.maxGuests} 人）
                  </label>
                  <Input
                    type="number"
                    min={1}
                    max={listing.maxGuests}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    prefixIcon={<Users className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">给房东留言</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="介绍一下自己和出行计划..."
                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  <span>免费取消（入住前 48 小时）</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 text-blue-500" />
                  <span>房东已实名认证</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-orange-500" />
                  <span>房东通常 2 小时内回复</span>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                loading={submitting}
                rightIcon={<ChevronRight className="h-4 w-4" />}
                onClick={handleSubmit}
              >
                提交申请
              </Button>

              <p className="text-center text-xs text-gray-400">
                点击提交即表示同意平台服务条款
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
