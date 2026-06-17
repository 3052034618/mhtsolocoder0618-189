import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Edit,
  Eye,
  Pause,
  Play,
  Trash2,
  Star,
  MapPin,
  MoreHorizontal,
  Home,
} from 'lucide-react'
import type { Listing, ListingStatus } from '@/types'
import { Button } from '@/components/Common/Button'
import { Badge } from '@/components/Common/Badge'
import { EmptyState } from '@/components/Common/EmptyState'
import { api } from '@/utils/api'
import { LISTING_STATUS_LABELS } from '@/utils/constants'
import { getListingTypeName, formatDate } from '@/utils/format'
import { cn } from '@/lib/utils'

type TabType = 'all' | ListingStatus

const TABS: { id: TabType; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'published', label: '已发布' },
  { id: 'draft', label: '草稿' },
  { id: 'paused', label: '已暂停' },
]

export default function ManageListings() {
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const [menuOpen, setMenuOpen] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [myListings, setMyListings] = useState<(Listing & { status: ListingStatus })[]>([])

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true)
      try {
        const data = await api.get<Listing[]>('/users/me/listings')
        setMyListings(data as (Listing & { status: ListingStatus })[])
      } catch (error) {
        console.error('Failed to fetch my listings:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchListings()
  }, [])

  const filteredListings =
    activeTab === 'all' ? myListings : myListings.filter((l) => l.status === activeTab)

  const handleToggleStatus = (listingId: string) => {
    setMenuOpen(null)
  }

  const handleDelete = (listingId: string) => {
    setDeleteConfirm(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">我的房源</h1>
            <p className="mt-1 text-sm text-gray-500">
              管理你发布的所有房源信息
            </p>
          </div>
          <Link to="/listings/create">
            <Button leftIcon={<Plus className="h-4 w-4" />}>发布新房源</Button>
          </Link>
        </div>

        <div className="mb-6 flex gap-1 border-b border-gray-200">
          {TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? myListings.length
                : myListings.filter((l) => l.status === tab.id).length
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  '-mb-px border-b-2 px-4 py-3 text-sm font-medium transition',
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
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {filteredListings.length === 0 ? (
          <EmptyState
            icon={<Home className="h-10 w-10" />}
            title={
              activeTab === 'all' ? '还没有发布房源' : `没有${TABS.find((t) => t.id === activeTab)?.label}的房源`
            }
            description={activeTab === 'all' ? '点击右上角按钮发布你的第一个房源' : '切换其他标签页查看房源'}
            action={
              activeTab === 'all'
                ? { label: '发布新房源', onClick: () => {} }
                : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => {
              const statusInfo = LISTING_STATUS_LABELS[listing.status]
              return (
                <div
                  key={listing.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={listing.coverImage}
                      alt={listing.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-3 top-3 flex gap-2">
                      <Badge variant={listing.status === 'published' ? 'success' : listing.status === 'paused' ? 'warning' : 'default'}>
                        {statusInfo.label}
                      </Badge>
                      <Badge variant="primary">{getListingTypeName(listing.type)}</Badge>
                    </div>

                    <div className="absolute right-3 top-3">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setMenuOpen(menuOpen === listing.id ? null : listing.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow hover:bg-white"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        {menuOpen === listing.id && (
                          <div className="absolute right-0 top-full z-10 mt-1 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(listing.id)}
                              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              {listing.status === 'published' ? (
                                <>
                                  <Pause className="h-4 w-4" />
                                  下架房源
                                </>
                              ) : (
                                <>
                                  <Play className="h-4 w-4" />
                                  上架房源
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setMenuOpen(null)
                                setDeleteConfirm(listing.id)
                              }}
                              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                              删除房源
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
                      {listing.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{listing.city}</span>
                      </div>
                      {listing.reviewCount > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium text-gray-900">
                            {listing.rating.toFixed(1)}
                          </span>
                          <span>({listing.reviewCount})</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-1 text-xs text-gray-400">
                      发布于 {formatDate(listing.createdAt, 'date')}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Link to={`/listings/${listing.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full" leftIcon={<Eye className="h-3.5 w-3.5" />}>
                          预览
                        </Button>
                      </Link>
                      <Link to={`/listings/${listing.id}/edit`} className="flex-1">
                        <Button variant="secondary" size="sm" className="w-full" leftIcon={<Edit className="h-3.5 w-3.5" />}>
                          编辑
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900">确认删除</h3>
            <p className="mt-2 text-sm text-gray-500">
              删除后房源将无法恢复，确定要删除这个房源吗？
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
                取消
              </Button>
              <Button
                variant="primary"
                className="bg-red-500 hover:from-red-600 hover:to-red-600"
                onClick={() => handleDelete(deleteConfirm)}
              >
                确认删除
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
