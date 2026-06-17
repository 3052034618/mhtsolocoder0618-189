import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search as SearchIcon,
  MapPin,
  Calendar,
  Users,
  SlidersHorizontal,
  LayoutGrid,
  Map,
  ChevronDown,
  Star,
  Filter,
  X,
} from 'lucide-react'
import type { Listing, ListingType } from '@/types'
import { ListingCard } from '@/components/Listing/ListingCard'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { Tag } from '@/components/Common/Tag'
import { Badge } from '@/components/Common/Badge'
import { EmptyState } from '@/components/Common/EmptyState'
import { LISTING_TYPES, AMENITIES, CITIES } from '@/utils/constants'
import { api } from '@/utils/api'

type SortOption = 'recommended' | 'credit' | 'reviews' | 'latest'

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'recommended', label: '推荐排序' },
  { id: 'credit', label: '信用分高' },
  { id: 'reviews', label: '评价最多' },
  { id: 'latest', label: '最新发布' },
]

export default function Search() {
  const [searchParams] = useSearchParams()
  const [destination, setDestination] = useState(searchParams.get('city') || '')
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '')
  const [guests, setGuests] = useState(Number(searchParams.get('guests')) || 1)
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [sortOpen, setSortOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [allListings, setAllListings] = useState<Listing[]>([])

  const [selectedTypes, setSelectedTypes] = useState<ListingType[]>([])
  const [freeOnly, setFreeOnly] = useState(false)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)
  const [minReviews, setMinReviews] = useState(0)

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true)
      try {
        const params: Record<string, unknown> = {}
        if (destination) params.city = destination
        if (guests > 1) params.minGuests = guests
        if (minRating > 0) params.minRating = minRating
        if (selectedTypes.length > 0) params.type = selectedTypes.join(',')
        const data = await api.get<Listing[]>('/listings', params)
        setAllListings(data || [])
      } catch (error) {
        console.error('Failed to fetch listings:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchListings()
  }, [destination, guests, minRating, selectedTypes.join(',')])

  const filteredListings = allListings.filter((listing) => {
    if (destination && !listing.city.includes(destination) && !listing.title.includes(destination)) {
      return false
    }
    if (selectedTypes.length > 0 && !selectedTypes.includes(listing.type)) {
      return false
    }
    if (freeOnly && listing.type !== 'couch') {
      return false
    }
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every((a) => listing.amenities.includes(a))
      if (!hasAllAmenities) return false
    }
    if (minRating > 0 && listing.rating < minRating) {
      return false
    }
    if (minReviews > 0 && listing.reviewCount < minReviews) {
      return false
    }
    return true
  })

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'credit':
        return b.host.creditScore - a.host.creditScore
      case 'reviews':
        return b.reviewCount - a.reviewCount
      case 'latest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'recommended':
      default:
        return b.rating * b.reviewCount - a.rating * a.reviewCount
    }
  })

  const pageSize = 6
  const paginatedListings = sortedListings.slice(0, page * pageSize)
  const hasMore = paginatedListings.length < sortedListings.length

  const toggleType = (type: ListingType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    )
  }

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((a) => a !== amenityId) : [...prev, amenityId],
    )
  }

  const clearFilters = () => {
    setSelectedTypes([])
    setFreeOnly(false)
    setSelectedAmenities([])
    setMinRating(0)
    setMinReviews(0)
  }

  const activeFiltersCount =
    selectedTypes.length + (freeOnly ? 1 : 0) + selectedAmenities.length + (minRating > 0 ? 1 : 0) + (minReviews > 0 ? 1 : 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-1 items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="搜索城市或房源名称"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  prefixIcon={<MapPin className="h-4 w-4" />}
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    placeholder="入住日期"
                    className="w-40"
                    prefixIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div className="relative">
                  <Input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    placeholder="退房日期"
                    className="w-40"
                    prefixIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div className="relative">
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-28"
                    prefixIcon={<Users className="h-4 w-4" />}
                  />
                </div>
              </div>
              <Button leftIcon={<SearchIcon className="h-4 w-4" />}>搜索</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-start gap-6">
          <aside className="w-72 shrink-0">
            <div className="sticky top-24 space-y-6 rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-900">筛选条件</h3>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs font-medium text-orange-500 hover:text-orange-600"
                  >
                    清除全部
                  </button>
                )}
              </div>

              <div>
                <h4 className="mb-3 text-sm font-medium text-gray-900">房源类型</h4>
                <div className="space-y-2">
                  {LISTING_TYPES.map((type) => (
                    <label
                      key={type.id}
                      className="flex cursor-pointer items-center gap-2 rounded-lg p-2 transition hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type.id)}
                        onChange={() => toggleType(type.id)}
                        className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{type.name}</div>
                        <div className="text-xs text-gray-500">{type.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-medium text-gray-900">价格</h4>
                <label className="flex cursor-pointer items-center gap-2 rounded-lg p-2 transition hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={freeOnly}
                    onChange={(e) => setFreeOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-900">仅显示免费（沙发客）</span>
                </label>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-medium text-gray-900">设施</h4>
                <div className="flex flex-wrap gap-2">
                  {AMENITIES.map((amenity) => (
                    <Tag
                      key={amenity.id}
                      variant={selectedAmenities.includes(amenity.id) ? 'primary' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleAmenity(amenity.id)}
                    >
                      {amenity.name}
                    </Tag>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-medium text-gray-900">评分</h4>
                <div className="flex flex-wrap gap-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => setMinRating(rating)}
                      className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm transition ${
                        minRating === rating
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {rating === 0 ? (
                        '全部'
                      ) : (
                        <>
                          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          {rating}+
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-medium text-gray-900">最少评价数</h4>
                <div className="flex flex-wrap gap-2">
                  {[0, 5, 10, 20].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setMinReviews(count)}
                      className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                        minReviews === count
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {count === 0 ? '全部' : `${count}+ 条`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">
                  共找到 <span className="font-semibold text-gray-900">{sortedListings.length}</span> 个房源
                </span>
                {activeFiltersCount > 0 && (
                  <Badge variant="primary">
                    {activeFiltersCount} 个筛选
                    {activeFiltersCount > 0 && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="ml-1 hover:text-orange-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400"
                  >
                    <Filter className="h-4 w-4" />
                    {SORT_OPTIONS.find((o) => o.id === sortBy)?.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {sortOpen && (
                    <div className="absolute right-0 top-full z-10 mt-1 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                      {SORT_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setSortBy(option.id)
                            setSortOpen(false)
                          }}
                          className={`block w-full px-4 py-2.5 text-left text-sm transition ${
                            sortBy === option.id
                              ? 'bg-orange-50 text-orange-600'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex rounded-lg border border-gray-300 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm transition ${
                      viewMode === 'list'
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                    列表
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm transition ${
                      viewMode === 'map'
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Map className="h-4 w-4" />
                    地图
                  </button>
                </div>
              </div>
            </div>

            {viewMode === 'map' ? (
              <div className="flex h-[600px] items-center justify-center rounded-xl border border-gray-200 bg-gray-100">
                <div className="text-center text-gray-500">
                  <Map className="mx-auto mb-2 h-12 w-12" />
                  <p className="text-sm">地图视图</p>
                </div>
              </div>
            ) : sortedListings.length === 0 ? (
              <EmptyState
                title="未找到匹配的房源"
                description="试试调整筛选条件或搜索其他目的地"
                action={{ label: '清除筛选', onClick: clearFilters }}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {paginatedListings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-8 text-center">
                    <Button
                      variant="outline"
                      size="lg"
                      loading={loading}
                      onClick={() => {
                        setLoading(true)
                        setTimeout(() => {
                          setPage((p) => p + 1)
                          setLoading(false)
                        }, 500)
                      }}
                    >
                      加载更多
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
