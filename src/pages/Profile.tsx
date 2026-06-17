import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Edit,
  Home,
  Calendar,
  MessageSquare,
  Star,
  Award,
  ShieldCheck,
  Gift,
  Settings,
  ChevronRight,
  Camera,
  MapPin,
} from 'lucide-react'
import type { Review } from '@/types'
import { api } from '@/utils/api'
import { useAuthStore } from '@/store/useAuthStore'
import { Container } from '@/components/Layout/Container'
import { Avatar } from '@/components/User/Avatar'
import { VerifyBadge } from '@/components/User/VerifyBadge'
import { CreditBadge } from '@/components/User/CreditBadge'
import { Button } from '@/components/Common/Button'
import { StarRating } from '@/components/Common/StarRating'
import { Badge } from '@/components/Common/Badge'

const QUICK_LINKS = [
  { icon: Home, label: '我的房源', href: '/my-listings', color: 'text-orange-500 bg-orange-50' },
  { icon: Calendar, label: '我的预约', href: '/bookings', color: 'text-blue-500 bg-blue-50' },
  { icon: Star, label: '我的评价', href: '/my-reviews', color: 'text-yellow-500 bg-yellow-50' },
  { icon: MessageSquare, label: '消息中心', href: '/messages', color: 'text-green-500 bg-green-50' },
  { icon: Gift, label: '积分商城', href: '/points', color: 'text-purple-500 bg-purple-50' },
  { icon: ShieldCheck, label: '实名认证', href: '/verify', color: 'text-emerald-500 bg-emerald-50' },
]

export default function Profile() {
  const navigate = useNavigate()
  const { user, fetchCurrentUser } = useAuthStore()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCurrentUser()
    const fetchReviews = async () => {
      try {
        const data = await api.get<Review[]>('/reviews', { limit: 5 })
        setReviews(data || [])
      } catch (error) {
        console.error('Failed to fetch reviews:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchReviews()
  }, [fetchCurrentUser])

  if (!user) {
    return null
  }

  const stats = [
    { label: '发布房源', value: user.totalHostings || 0 },
    { label: '接待次数', value: user.totalHostings || 0 },
    { label: '出游次数', value: user.totalStays || 0 },
    { label: '评价数', value: user.reviewCount || 0 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 pb-20 pt-10">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20pattern%20soft%20warm%20colors&image_size=landscape_16_9)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Container className="relative">
          <div className="flex flex-col items-center text-center text-white md:flex-row md:items-end md:text-left">
            <div className="relative">
              <Avatar src={user.avatar} name={user.nickname} size="xl" className="ring-4 ring-white/30" />
              <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition hover:bg-gray-100">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 md:ml-6 md:mt-0 md:pb-2">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <h1 className="text-2xl font-bold">{user.nickname}</h1>
                <VerifyBadge type="idCard" verified={user.idCardVerified} />
                <VerifyBadge type="address" verified={user.addressVerified} />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm text-white/80 md:justify-start">
                <span>信用分：{user.creditScore}</span>
                <span>积分：{user.points}</span>
                {user.reviewCount > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{user.reviewRating.toFixed(1)} ({user.reviewCount})</span>
                  </div>
                )}
              </div>
              {user.bio && (
                <p className="mt-2 max-w-md text-sm text-white/80">{user.bio}</p>
              )}
            </div>
            <div className="mt-4 md:ml-auto md:mt-0 md:pb-2">
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 text-white hover:bg-white/30 backdrop-blur"
                  onClick={() => navigate('/edit-profile')}
                >
                  <Edit className="h-4 w-4" />
                  编辑资料
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/50 text-white hover:bg-white/10 backdrop-blur"
                >
                  <Settings className="h-4 w-4" />
                  设置
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="-mt-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">快捷入口</h2>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="flex items-center gap-3 rounded-xl p-4 transition hover:bg-gray-50"
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${link.color}`}>
                      <link.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{link.label}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">最近评价</h2>
                <Link
                  to="/my-reviews"
                  className="flex items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600"
                >
                  查看全部
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="flex gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-200" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 w-1/4 rounded bg-gray-200" />
                          <div className="h-4 w-full rounded bg-gray-200" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : reviews.length === 0 ? (
                <div className="py-12 text-center text-gray-500">
                  <Award className="mx-auto h-12 w-12 text-gray-300" />
                  <p className="mt-3">暂无评价</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <Avatar
                          src={review.fromUser?.avatar}
                          name={review.fromUser?.nickname}
                          size="sm"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900">
                              {review.fromUser?.nickname}
                            </span>
                            <span className="text-xs text-gray-400">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="mt-1">
                            <StarRating value={review.rating} readOnly size="sm" />
                          </div>
                          <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-500">信用分</h3>
              <div className="mt-4 flex items-center justify-center">
                <CreditBadge score={user.creditScore} size="lg" />
              </div>
              <Link
                to="/credit"
                className="mt-4 flex items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                查看详情
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-500">认证信息</h3>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50">
                      <ShieldCheck className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">身份证认证</div>
                      <div className="text-xs text-gray-500">
                        {user.idCardVerified ? '已完成认证' : '未完成认证'}
                      </div>
                    </div>
                  </div>
                  {user.idCardVerified ? (
                    <Badge variant="success">已认证</Badge>
                  ) : (
                    <Link to="/verify" className="text-xs font-medium text-orange-500 hover:text-orange-600">
                      去认证
                    </Link>
                  )}
                </div>
                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                      <MapPin className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">地址核验</div>
                      <div className="text-xs text-gray-500">
                        {user.addressVerified ? '已完成认证' : '未完成认证'}
                      </div>
                    </div>
                  </div>
                  {user.addressVerified ? (
                    <Badge variant="success">已认证</Badge>
                  ) : (
                    <Link to="/verify" className="text-xs font-medium text-orange-500 hover:text-orange-600">
                      去认证
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-orange-50 to-pink-50 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-500">
                  <Gift className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">我的积分</div>
                  <div className="text-2xl font-bold text-orange-500">{user.points}</div>
                </div>
              </div>
              <Link
                to="/points"
                className="mt-4 block w-full rounded-lg bg-white py-2 text-center text-sm font-medium text-orange-500 transition hover:bg-orange-50"
              >
                前往积分商城
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
