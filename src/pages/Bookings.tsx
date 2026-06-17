import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  Users,
  ChevronRight,
  Star,
  X,
  CalendarCheck,
  CalendarX,
  Clock,
  CheckCircle,
  MessageSquare,
} from 'lucide-react'
import type { Booking, BookingStatus, Listing, User } from '@/types'
import { Button } from '@/components/Common/Button'
import { Badge } from '@/components/Common/Badge'
import { EmptyState } from '@/components/Common/EmptyState'
import { Avatar } from '@/components/User/Avatar'
import { CreditBadge } from '@/components/User/CreditBadge'
import { api } from '@/utils/api'
import { BOOKING_STATUS_LABELS } from '@/utils/constants'
import { formatDate, formatDateRange, getNights } from '@/utils/format'
import { cn } from '@/lib/utils'

type TabType = 'pending' | 'accepted' | 'completed' | 'rejected_cancelled'

const TABS: { id: TabType; label: string; statuses: BookingStatus[] }[] = [
  { id: 'pending', label: '待确认', statuses: ['pending'] },
  { id: 'accepted', label: '已接受', statuses: ['accepted'] },
  { id: 'completed', label: '已完成', statuses: ['completed'] },
  { id: 'rejected_cancelled', label: '已拒绝/取消', statuses: ['rejected', 'cancelled', 'no_show'] },
]

type EnrichedBooking = Booking & { listing?: Listing; host?: User }

export default function Bookings() {
  const [activeTab, setActiveTab] = useState<TabType>('pending')
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [enrichedBookings, setEnrichedBookings] = useState<EnrichedBooking[]>([])

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true)
      try {
        const data = await api.get<Booking[]>('/bookings/mine')
        const enriched: EnrichedBooking[] = data.map((booking) => ({
          ...booking,
          listing: booking.listing,
          host: booking.listing?.host,
        }))
        setEnrichedBookings(enriched)
      } catch (error) {
        console.error('Failed to fetch bookings:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchBookings()
  }, [])

  const currentTabConfig = TABS.find((t) => t.id === activeTab)!
  const filteredBookings = enrichedBookings.filter((b) =>
    currentTabConfig.statuses.includes(b.status),
  )

  const handleCancel = () => {
    setCancelBookingId(null)
  }

  const getTabCount = (tab: TabType) => {
    const tabConfig = TABS.find((t) => t.id === tab)!
    return enrichedBookings.filter((b) => tabConfig.statuses.includes(b.status)).length
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">我的预约</h1>
          <p className="mt-1 text-sm text-gray-500">查看和管理你的住宿预约</p>
        </div>

        <div className="mb-6 flex gap-1 overflow-x-auto border-b border-gray-200">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                '-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition',
                activeTab === tab.id
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700',
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'ml-1.5 rounded-full px-2 py-0.5 text-xs',
                  activeTab === tab.id ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500',
                )}
              >
                {getTabCount(tab.id)}
              </span>
            </button>
          ))}
        </div>

        {filteredBookings.length === 0 ? (
          <EmptyState
            icon={<Calendar className="h-10 w-10" />}
            title={`暂无${currentTabConfig.label}的预约`}
            description="去搜索看看有哪些感兴趣的房源吧"
          />
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const statusInfo = BOOKING_STATUS_LABELS[booking.status]
              const nights = getNights(booking.checkIn, booking.checkOut)

              return (
                <div
                  key={booking.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
                >
                  <div className="flex flex-col sm:flex-row">
                    <Link
                      to={`/listings/${booking.listingId}`}
                      className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-gray-100 sm:aspect-auto sm:w-56"
                    >
                      <img
                        src={booking.listing?.coverImage}
                        alt={booking.listing?.title}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <Badge
                              variant={
                                booking.status === 'accepted'
                                  ? 'info'
                                  : booking.status === 'completed'
                                  ? 'success'
                                  : booking.status === 'pending'
                                  ? 'warning'
                                  : 'danger'
                              }
                            >
                              {statusInfo.label}
                            </Badge>
                            {booking.status === 'pending' && (
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Clock className="h-3 w-3" />
                                等待房东确认
                              </div>
                            )}
                          </div>
                          <Link
                            to={`/listings/${booking.listingId}`}
                            className="line-clamp-1 text-base font-semibold text-gray-900 hover:text-orange-500"
                          >
                            {booking.listing?.title}
                          </Link>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-gray-600 sm:grid-cols-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span>{formatDateRange(booking.checkIn, booking.checkOut)}</span>
                          <span className="text-gray-400">·</span>
                          <span>{nights} 晚</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span>{booking.guests} 人</span>
                        </div>
                      </div>

                      {booking.rejectReason && (
                        <div className="mt-3 rounded-lg bg-red-50 p-3">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                            <CalendarX className="h-3.5 w-3.5" />
                            拒绝原因
                          </div>
                          <p className="mt-1 text-sm text-red-600">{booking.rejectReason}</p>
                        </div>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                        <Link
                          to={`/users/${booking.hostId}`}
                          className="flex items-center gap-3"
                        >
                          <Avatar
                            src={booking.host?.avatar}
                            name={booking.host?.nickname}
                            size="sm"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {booking.host?.nickname}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              {booking.host?.reviewRating.toFixed(1)}
                              <span>({booking.host?.reviewCount})</span>
                            </div>
                          </div>
                          <CreditBadge
                            score={Math.round((booking.host?.creditScore || 0) / 10)}
                            size="sm"
                          />
                        </Link>

                        <div className="flex items-center gap-2">
                          {booking.status === 'accepted' && (
                            <Button
                              variant="outline"
                              size="sm"
                              leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
                            >
                              联系房东
                            </Button>
                          )}

                          {booking.status === 'pending' && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:bg-red-50 hover:text-red-700"
                              leftIcon={<X className="h-3.5 w-3.5" />}
                              onClick={() => setCancelBookingId(booking.id)}
                            >
                              取消预约
                            </Button>
                          )}

                          {booking.status === 'completed' && (
                            <Button
                              variant="secondary"
                              size="sm"
                              leftIcon={<Star className="h-3.5 w-3.5" />}
                            >
                              评价
                            </Button>
                          )}

                          <Link to={`/bookings/${booking.id}`}>
                            <Button
                              size="sm"
                              rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
                            >
                              详情
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {cancelBookingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900">确认取消预约</h3>
            <p className="mt-2 text-sm text-gray-500">
              取消后需要重新申请才能入住，确定要取消这个预约吗？
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setCancelBookingId(null)}>
                再想想
              </Button>
              <Button
                className="bg-red-500 hover:from-red-600 hover:to-red-600"
                onClick={handleCancel}
              >
                确认取消
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
