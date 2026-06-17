import { useState } from 'react'
import { Shield, Clock, CheckCircle, Users, MessageSquare, TrendingUp, TrendingDown, Star, X, Send } from 'lucide-react'
import type { Review, CreditBreakdown, CreditHistory, User, Booking } from '@/types'
import { Avatar } from '@/components/User/Avatar'
import { StarRating } from '@/components/Common/StarRating'
import { Button } from '@/components/Common/Button'
import { EmptyState } from '@/components/Common/EmptyState'
import { Container } from '@/components/Layout/Container'

const mockCreditBreakdown: CreditBreakdown[] = [
  { category: '身份认证', score: 25, description: '完成实名认证 +25分' },
  { category: '历史评价', score: 30, description: '累计好评 +30分' },
  { category: '守约记录', score: 25, description: '无违约记录 +25分' },
  { category: '社区活跃', score: 10, description: '发帖评论 +10分' },
]

const mockCreditHistory: CreditHistory[] = [
  { date: '2024-06-15', change: 5, reason: '发表优质评论' },
  { date: '2024-06-10', change: 10, reason: '完成实名认证' },
  { date: '2024-06-05', change: -5, reason: '预约未按时入住' },
  { date: '2024-05-28', change: 3, reason: '发布房源好评' },
  { date: '2024-05-20', change: 2, reason: '每日登录奖励' },
]

const mockUser: User = {
  id: '1',
  phone: '13800138001',
  nickname: '小明同学',
  avatar: '',
  idCardVerified: true,
  addressVerified: true,
  creditScore: 90,
  points: 1500,
  totalHostings: 20,
  totalStays: 15,
  reviewRating: 4.8,
  reviewCount: 30,
  createdAt: '2024-01-01T00:00:00Z',
}

const mockReviewsReceived: Review[] = [
  {
    id: 'r1',
    bookingId: 'b1',
    fromUserId: '2',
    fromUser: {
      id: '2',
      phone: '13800138002',
      nickname: '旅行者小王',
      avatar: '',
      idCardVerified: true,
      addressVerified: false,
      creditScore: 85,
      points: 600,
      totalHostings: 0,
      totalStays: 12,
      reviewRating: 4.5,
      reviewCount: 8,
      createdAt: '2024-02-01T00:00:00Z',
    } as User,
    toUserId: '1',
    rating: 5,
    comment: '房东非常热情，房间干净整洁，位置也很方便。下次还会再来！',
    images: [],
    reply: '感谢您的好评，期待您的再次光临！',
    createdAt: '2024-06-15T10:00:00Z',
  },
  {
    id: 'r2',
    bookingId: 'b2',
    fromUserId: '3',
    fromUser: {
      id: '3',
      phone: '13800138003',
      nickname: '背包客小李',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 92,
      points: 1800,
      totalHostings: 10,
      totalStays: 25,
      reviewRating: 4.9,
      reviewCount: 20,
      createdAt: '2023-11-01T00:00:00Z',
    } as User,
    toUserId: '1',
    rating: 4,
    comment: '整体不错，就是热水稍微小了一点。其他都很满意。',
    images: [],
    createdAt: '2024-06-10T15:30:00Z',
  },
]

const mockReviewsGiven: Review[] = [
  {
    id: 'r3',
    bookingId: 'b3',
    fromUserId: '1',
    fromUser: mockUser,
    toUserId: '4',
    rating: 5,
    comment: '非常棒的住宿体验，房东人很好，房间也很舒适。推荐给大家！',
    images: [],
    createdAt: '2024-06-08T09:00:00Z',
  },
]

const mockPendingReviews: Booking[] = [
  {
    id: 'b4',
    listingId: 'l1',
    listing: {
      id: 'l1',
      hostId: '5',
      host: {} as User,
      title: '温馨两居室公寓 - 市中心位置',
      description: '',
      type: 'apartment',
      city: '北京',
      address: '',
      latitude: 0,
      longitude: 0,
      maxGuests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 1,
      images: [],
      coverImage: '',
      amenities: [],
      rules: { checkInTime: '', checkOutTime: '', petsAllowed: false, smokingAllowed: false },
      availableDates: [],
      blockedDates: [],
      minNights: 1,
      maxNights: 30,
      rating: 4.7,
      reviewCount: 15,
      status: 'published',
      createdAt: '2024-01-01T00:00:00Z',
    },
    guestId: '1',
    guest: mockUser,
    hostId: '5',
    checkIn: '2024-06-01',
    checkOut: '2024-06-03',
    guests: 2,
    message: '',
    status: 'completed',
    createdAt: '2024-05-20T00:00:00Z',
  },
]

type TabType = 'received' | 'given' | 'pending'

export default function UserReviews() {
  const [activeTab, setActiveTab] = useState<TabType>('received')
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  const getCreditLevel = (score: number) => {
    if (score >= 90) return { level: '优秀', color: 'text-green-600', bgColor: 'bg-green-50' }
    if (score >= 80) return { level: '良好', color: 'text-blue-600', bgColor: 'bg-blue-50' }
    if (score >= 60) return { level: '一般', color: 'text-yellow-600', bgColor: 'bg-yellow-50' }
    return { level: '较差', color: 'text-red-600', bgColor: 'bg-red-50' }
  }

  const creditLevel = getCreditLevel(mockUser.creditScore)
  const progressPercentage = (mockUser.creditScore / 100) * 100

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const handleOpenReviewModal = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowReviewModal(true)
    setReviewRating(5)
    setReviewComment('')
  }

  const handleSubmitReview = () => {
    setShowReviewModal(false)
    setSelectedBooking(null)
  }

  const getBreakdownIcon = (category: string) => {
    switch (category) {
      case '身份认证':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case '历史评价':
        return <Star className="h-5 w-5 text-yellow-500" />
      case '守约记录':
        return <Shield className="h-5 w-5 text-blue-500" />
      case '社区活跃':
        return <Users className="h-5 w-5 text-purple-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const renderReviewCard = (review: Review, type: 'received' | 'given') => {
    const user = type === 'received' ? review.fromUser : mockUser
    return (
      <div key={review.id} className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar src={user.avatar} name={user.nickname} size="md" />
            <div>
              <p className="font-medium text-gray-900">{user.nickname}</p>
              <p className="text-sm text-gray-500">{formatDate(review.createdAt)}</p>
            </div>
          </div>
          <StarRating value={review.rating} readOnly size="sm" showValue />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-gray-700">{review.comment}</p>
        {review.reply && (
          <div className="mt-3 rounded-lg bg-gray-50 p-3">
            <p className="text-sm font-medium text-gray-700">我的回复：</p>
            <p className="mt-1 text-sm text-gray-600">{review.reply}</p>
          </div>
        )}
        {type === 'received' && !review.reply && (
          <button
            type="button"
            className="mt-3 text-sm font-medium text-orange-500 hover:text-orange-600"
          >
            回复评价
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">我的评价与信用</h1>
          <p className="mt-1 text-sm text-gray-500">查看您的信用评分和历史评价</p>
        </div>

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="flex items-center gap-6">
              <div className="relative h-40 w-40">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 160 160">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-gray-100"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    className="text-gradient-to-r from-orange-500 to-pink-500"
                    strokeDasharray={`${progressPercentage * 4.4} 440`}
                    style={{
                      stroke: 'url(#gradient)',
                    }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-gray-900">{mockUser.creditScore}</span>
                  <span className={`mt-1 rounded-full px-3 py-0.5 text-xs font-medium ${creditLevel.bgColor} ${creditLevel.color}`}>
                    {creditLevel.level}
                  </span>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">信用分</h2>
                <p className="mt-1 text-sm text-gray-500">满分 100 分</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <StarRating value={mockUser.reviewRating} readOnly size="sm" />
                    <span className="text-sm text-gray-600">{mockUser.reviewRating} 分</span>
                  </div>
                  <span className="text-sm text-gray-500">{mockUser.reviewCount} 条评价</span>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="mb-4 text-sm font-semibold text-gray-900">信用分构成</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {mockCreditBreakdown.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                      {getBreakdownIcon(item.category)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{item.category}</p>
                        <span className="text-sm font-semibold text-orange-500">+{item.score}</span>
                      </div>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-100 pt-6">
            <h3 className="mb-4 text-sm font-semibold text-gray-900">信用历史记录</h3>
            <div className="space-y-3">
              {mockCreditHistory.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    {item.change > 0 ? (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      </div>
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.reason}</p>
                      <p className="text-xs text-gray-500">{formatDate(item.date)}</p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-semibold ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {item.change > 0 ? '+' : ''}
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('received')}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition ${activeTab === 'received' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <MessageSquare className="h-4 w-4" />
                收到的评价
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {mockReviewsReceived.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('given')}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition ${activeTab === 'given' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <Send className="h-4 w-4" />
                发出的评价
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {mockReviewsGiven.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('pending')}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition ${activeTab === 'pending' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <Clock className="h-4 w-4" />
                待我评价
                <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-600">
                  {mockPendingReviews.length}
                </span>
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'received' && (
              <div className="space-y-4">
                {mockReviewsReceived.length === 0 ? (
                  <EmptyState title="暂无收到的评价" description="当有房客评价您时会显示在这里" />
                ) : (
                  mockReviewsReceived.map((review) => renderReviewCard(review, 'received'))
                )}
              </div>
            )}

            {activeTab === 'given' && (
              <div className="space-y-4">
                {mockReviewsGiven.length === 0 ? (
                  <EmptyState title="暂无发出的评价" description="完成入住后可以评价房东" />
                ) : (
                  mockReviewsGiven.map((review) => renderReviewCard(review, 'given'))
                )}
              </div>
            )}

            {activeTab === 'pending' && (
              <div className="space-y-4">
                {mockPendingReviews.length === 0 ? (
                  <EmptyState title="暂无待评价的预约" description="完成入住后记得评价哦" />
                ) : (
                  mockPendingReviews.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                          {booking.listing.coverImage && (
                            <img
                              src={booking.listing.coverImage}
                              alt={booking.listing.title}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{booking.listing.title}</h4>
                          <p className="mt-1 text-sm text-gray-500">
                            {booking.checkIn} 至 {booking.checkOut}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            {booking.listing.city} · {booking.guests}位房客
                          </p>
                        </div>
                      </div>
                      <Button onClick={() => handleOpenReviewModal(booking)}>去评价</Button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </Container>

      {showReviewModal && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">发表评价</h3>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600">您正在评价：</p>
              <p className="mt-1 font-medium text-gray-900">{selectedBooking.listing.title}</p>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-gray-700">综合评分</label>
              <StarRating
                value={reviewRating}
                size="lg"
                onChange={setReviewRating}
                showValue
              />
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-gray-700">评价内容</label>
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="分享您的住宿体验..."
                rows={4}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                取消
              </Button>
              <Button onClick={handleSubmitReview}>提交评价</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
