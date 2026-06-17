import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  Users,
  Check,
  X,
  MessageSquare,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Inbox,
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

type TabType = 'pending' | 'accepted' | 'rejected' | 'completed'

const TABS: { id: TabType; label: string; statuses: BookingStatus[] }[] = [
  { id: 'pending', label: '待处理', statuses: ['pending'] },
  { id: 'accepted', label: '已接受', statuses: ['accepted'] },
  { id: 'rejected', label: '已拒绝', statuses: ['rejected'] },
  { id: 'completed', label: '已完成', statuses: ['completed'] },
]

type EnrichedBooking = Booking & { listing?: Listing; guest?: User }

export default function BookingRequests() {
  const [activeTab, setActiveTab] = useState<TabType>('pending')
  const [rejectBookingId, setRejectBookingId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')
  const [loading, setLoading] = useState(true)
  const [enrichedBookings, setEnrichedBookings] = useState<EnrichedBooking[]>([])

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true)
      try {
        const data = await api.get<Booking[]>('/bookings/received')
        const enriched: EnrichedBooking[] = data.map((booking) => ({
          ...booking,
          listing: booking.listing,
          guest: booking.guest,
        }))
        setEnrichedBookings(enriched)
      } catch (error) {
        console.error('Failed to fetch booking requests:', error)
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

  const handleAccept = (bookingId: string) => {
  }

  const handleReject = () => {
    setRejectBookingId(null)
    setRejectReason('')
  }

  const getTabCount = (tab: TabType) => {
    const tabConfig = TABS.find((t) => t.id === tab)!
    return enrichedBookings.filter((b) => tabConfig.statuses.includes(b.status)).length
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">预约申请</h1>
          <p className="mt-1 text-sm text-gray-500">管理房客的住宿申请</p>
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
            icon={<Inbox className="h-10 w-10" />}
            title={`暂无${currentTabConfig.label}的申请`}
            description={
              activeTab === 'pending' ? '目前没有新的预约申请，耐心等待哦～' : '切换其他标签页查看申请'
            }
          />
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const statusInfo = BOOKING_STATUS_LABELS[booking.status]
              const nights = getNights(booking.checkIn, booking.checkOut)
              const guestCreditScore = Math.round((booking.guest?.creditScore || 0) / 10)

              return (
                <div
                  key={booking.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
                >
                  <div className="p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3">
                        <Avatar
                          src={booking.guest?.avatar}
                          name={booking.guest?.nickname}
                          size="lg"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-gray-900">
                              {booking.guest?.nickname}
                            </span>
                            {booking.guest?.idCardVerified && (
                              <Badge variant="success" size="sm">已认证</Badge>
                            )}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{booking.guest?.reviewRating.toFixed(1)}</span>
                              <span>({booking.guest?.reviewCount} 评价)</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span>入住 {booking.guest?.totalStays} 次</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:ml-auto">
                        <CreditBadge score={guestCreditScore} size="sm" />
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
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Calendar className="h-3.5 w-3.5" />
                          入住日期
                        </div>
                        <div className="mt-1 text-sm font-medium text-gray-900">
                          {formatDateRange(booking.checkIn, booking.checkOut)}
                        </div>
                        <div className="text-xs text-gray-500">共 {nights} 晚</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Users className="h-3.5 w-3.5" />
                          入住人数
                        </div>
                        <div className="mt-1 text-sm font-medium text-gray-900">
                          {booking.guests} 人
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Clock className="h-3.5 w-3.5" />
                          申请时间
                        </div>
                        <div className="mt-1 text-sm font-medium text-gray-900">
                          {formatDate(booking.createdAt, 'date')}
                        </div>
                      </div>
                    </div>

                    {booking.listing && (
                      <Link
                        to={`/listings/${booking.listingId}`}
                        className="mt-4 flex items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:border-orange-200 hover:bg-orange-50/50"
                      >
                        <img
                          src={booking.listing.coverImage}
                          alt={booking.listing.title}
                          className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="line-clamp-1 text-sm font-medium text-gray-900">
                            {booking.listing.title}
                          </div>
                          <div className="text-xs text-gray-500">{booking.listing.city}</div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </Link>
                    )}

                    {booking.message && (
                      <div className="mt-4 rounded-lg border border-gray-200 p-4">
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-gray-500">
                          <MessageSquare className="h-3.5 w-3.5" />
                          房客留言
                        </div>
                        <p className="text-sm text-gray-700">{booking.message}</p>
                      </div>
                    )}

                    {booking.rejectReason && (
                      <div className="mt-4 rounded-lg bg-red-50 p-4">
                        <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          拒绝原因
                        </div>
                        <p className="text-sm text-red-600">{booking.rejectReason}</p>
                      </div>
                    )}

                    {booking.status === 'pending' && (
                      <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
                        >
                          发起聊天
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          leftIcon={<X className="h-3.5 w-3.5" />}
                          onClick={() => setRejectBookingId(booking.id)}
                        >
                          拒绝
                        </Button>
                        <Button
                          size="sm"
                          leftIcon={<Check className="h-3.5 w-3.5" />}
                          onClick={() => handleAccept(booking.id)}
                        >
                          接受申请
                        </Button>
                      </div>
                    )}

                    {(booking.status === 'accepted' || booking.status === 'completed') && (
                      <div className="mt-5 flex justify-end">
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
                        >
                          联系房客
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {rejectBookingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900">拒绝申请</h3>
            <p className="mt-1 text-sm text-gray-500">
              请告知房客拒绝的原因，这将帮助房客改进
            </p>

            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">拒绝原因</label>
              <textarea
                rows={4}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="请输入拒绝原因..."
                className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setRejectBookingId(null)}>
                取消
              </Button>
              <Button
                className="bg-red-500 hover:from-red-600 hover:to-red-600"
                onClick={handleReject}
                disabled={!rejectReason.trim()}
              >
                确认拒绝
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
