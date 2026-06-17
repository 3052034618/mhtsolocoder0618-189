import { useState } from 'react'
import { Coins, Gift, TrendingUp, TrendingDown, Pin, Eye, Crown, Calendar, UserPlus, Home, MessageSquare, CheckCircle, Info, Sparkles } from 'lucide-react'
import { Button } from '@/components/Common/Button'
import { Container } from '@/components/Layout/Container'
import { cn } from '@/lib/utils'

interface PointProduct {
  id: string
  name: string
  description: string
  points: number
  icon: React.ReactNode
  tag?: string
  image?: string
}

interface PointTask {
  id: string
  name: string
  description: string
  points: number
  completed: boolean
  icon: React.ReactNode
}

interface PointRecord {
  id: string
  type: 'earn' | 'spend'
  description: string
  points: number
  date: string
}

const mockProducts: PointProduct[] = [
  {
    id: 'p1',
    name: '置顶推荐',
    description: '房源置顶展示24小时，获得更多曝光',
    points: 500,
    icon: <Pin className="h-8 w-8 text-orange-500" />,
    tag: '热门',
  },
  {
    id: 'p2',
    name: '优先曝光',
    description: '搜索结果优先展示7天',
    points: 300,
    icon: <Eye className="h-8 w-8 text-blue-500" />,
  },
  {
    id: 'p3',
    name: '精美头像框',
    description: '专属会员头像框，彰显身份',
    points: 200,
    icon: <Crown className="h-8 w-8 text-yellow-500" />,
    tag: '新品',
  },
  {
    id: 'p4',
    name: '平台活动资格',
    description: '获得平台专属活动参与资格',
    points: 1000,
    icon: <Calendar className="h-8 w-8 text-purple-500" />,
  },
]

const mockTasks: PointTask[] = [
  {
    id: 't1',
    name: '完善个人资料',
    description: '填写完整的个人信息',
    points: 50,
    completed: true,
    icon: <UserPlus className="h-5 w-5" />,
  },
  {
    id: 't2',
    name: '发布房源',
    description: '成功发布一条房源信息',
    points: 100,
    completed: false,
    icon: <Home className="h-5 w-5" />,
  },
  {
    id: 't3',
    name: '发表评论',
    description: '在社区发表一条评论',
    points: 10,
    completed: false,
    icon: <MessageSquare className="h-5 w-5" />,
  },
]

const mockEarnRecords: PointRecord[] = [
  { id: 'r1', type: 'earn', description: '每日登录奖励', points: 5, date: '2024-06-17 08:30' },
  { id: 'r2', type: 'earn', description: '发布房源', points: 100, date: '2024-06-15 14:20' },
  { id: 'r3', type: 'earn', description: '发表优质评论', points: 20, date: '2024-06-14 10:15' },
  { id: 'r4', type: 'earn', description: '完善个人资料', points: 50, date: '2024-06-10 16:00' },
]

const mockSpendRecords: PointRecord[] = [
  { id: 'r5', type: 'spend', description: '兑换置顶推荐', points: -500, date: '2024-06-16 09:00' },
  { id: 'r6', type: 'spend', description: '兑换精美头像框', points: -200, date: '2024-06-12 11:30' },
]

type TabType = 'earn' | 'spend'

export default function PointsMall() {
  const [activeTab, setActiveTab] = useState<TabType>('earn')
  const currentPoints = 1580
  const todayEarnable = 115

  const formatDate = (dateStr: string) => {
    return dateStr
  }

  const records = activeTab === 'earn' ? mockEarnRecords : mockSpendRecords

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">积分商城</h1>
          <p className="mt-1 text-sm text-gray-500">赚取积分，兑换超值好礼</p>
        </div>

        <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-orange-400 to-pink-500 p-6 text-white">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <Coins className="h-10 w-10" />
              </div>
              <div>
                <p className="text-sm text-white/80">当前积分</p>
                <p className="mt-1 text-4xl font-bold">{currentPoints.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex gap-8">
              <div>
                <p className="text-sm text-white/80">今日可获</p>
                <p className="mt-1 flex items-center gap-1 text-2xl font-semibold">
                  <Sparkles className="h-5 w-5" />
                  +{todayEarnable}
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm text-white/90 hover:text-white"
                >
                  <Info className="h-4 w-4" />
                  积分获取规则
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('earn')}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition ${activeTab === 'earn' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <TrendingUp className="h-4 w-4" />
                获取记录
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('spend')}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition ${activeTab === 'spend' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <TrendingDown className="h-4 w-4" />
                消费记录
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-3">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full',
                        record.type === 'earn' ? 'bg-green-100' : 'bg-orange-100',
                      )}
                    >
                      {record.type === 'earn' ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <Gift className="h-4 w-4 text-orange-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{record.description}</p>
                      <p className="text-xs text-gray-500">{formatDate(record.date)}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'text-sm font-semibold',
                      record.type === 'earn' ? 'text-green-600' : 'text-orange-600',
                    )}
                  >
                    {record.points > 0 ? '+' : ''}
                    {record.points}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">增值服务</h2>
            <p className="text-sm text-gray-500">用积分兑换更多权益</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mockProducts.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-lg"
              >
                {product.tag && (
                  <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-2.5 py-0.5 text-xs font-medium text-white">
                    {product.tag}
                  </span>
                )}
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-gray-50 transition group-hover:bg-orange-50">
                  {product.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-gray-500">{product.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Coins className="h-4 w-4 text-orange-500" />
                    <span className="text-lg font-bold text-orange-500">{product.points}</span>
                  </div>
                  <Button
                    size="sm"
                    disabled={currentPoints < product.points}
                  >
                    兑换
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">每日任务</h2>
            <p className="text-sm text-gray-500">完成任务赚取积分</p>
          </div>
          <div className="space-y-3">
            {mockTasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  'flex items-center justify-between rounded-xl p-4 transition',
                  task.completed ? 'bg-green-50' : 'bg-gray-50 hover:bg-gray-100',
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      task.completed ? 'bg-green-200 text-green-700' : 'bg-white text-gray-500',
                    )}
                  >
                    {task.completed ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      task.icon
                    )}
                  </div>
                  <div>
                    <p
                      className={cn(
                        'font-medium',
                        task.completed ? 'text-green-700' : 'text-gray-900',
                      )}
                    >
                      {task.name}
                    </p>
                    <p className="text-sm text-gray-500">{task.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Coins className="h-4 w-4 text-orange-500" />
                    <span className="font-semibold text-orange-500">+{task.points}</span>
                  </div>
                  {task.completed ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                      已完成
                    </span>
                  ) : (
                    <Button size="sm" variant="outline">
                      去完成
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}
