import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Flame, Clock, Hash, TrendingUp, User } from 'lucide-react'
import type { Post, User as UserType } from '@/types'
import { PostCard } from '@/components/Forum/PostCard'
import { Avatar } from '@/components/User/Avatar'
import { Button } from '@/components/Common/Button'
import { Container } from '@/components/Layout/Container'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'all', name: '全部' },
  { id: 'travel', name: '旅行攻略' },
  { id: 'food', name: '美食推荐' },
  { id: 'photo', name: '摄影技巧' },
  { id: 'host', name: '房东分享' },
  { id: 'beginner', name: '新手入门' },
]

const sortOptions = [
  { id: 'latest', name: '最新', icon: Clock },
  { id: 'hot', name: '热门', icon: Flame },
]

const mockPosts: Post[] = [
  {
    id: '1',
    authorId: '2',
    author: {
      id: '2',
      phone: '13800138002',
      nickname: '旅行达人小王',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 95,
      points: 2500,
      totalHostings: 30,
      totalStays: 50,
      reviewRating: 4.9,
      reviewCount: 45,
      createdAt: '2023-06-01T00:00:00Z',
    } as UserType,
    title: '云南大理7天深度游攻略，带你玩转风花雪月',
    category: '旅行攻略',
    content: '大理是一个让人来了就不想走的地方。在这里，你可以感受到风花雪月的浪漫，也可以体验到白族文化的独特魅力。本文将为大家详细介绍大理7天的旅行行程安排...',
    images: [],
    likeCount: 328,
    commentCount: 56,
    viewCount: 2890,
    liked: false,
    favorited: false,
    comments: [],
    createdAt: '2024-06-17T10:30:00Z',
  },
  {
    id: '2',
    authorId: '3',
    author: {
      id: '3',
      phone: '13800138003',
      nickname: '美食博主小李',
      avatar: '',
      idCardVerified: true,
      addressVerified: false,
      creditScore: 88,
      points: 1800,
      totalHostings: 5,
      totalStays: 30,
      reviewRating: 4.7,
      reviewCount: 25,
      createdAt: '2023-08-15T00:00:00Z',
    } as UserType,
    title: '成都本地人都去的隐藏美食小店，不踩雷！',
    category: '美食推荐',
    content: '作为一个土生土长的成都人，今天给大家推荐几家真正的本地人常去的美食店，避开那些网红打卡点，品尝正宗的成都味道...',
    images: [],
    likeCount: 512,
    commentCount: 89,
    viewCount: 5620,
    liked: true,
    favorited: false,
    comments: [],
    createdAt: '2024-06-16T15:20:00Z',
  },
  {
    id: '3',
    authorId: '4',
    author: {
      id: '4',
      phone: '13800138004',
      nickname: '摄影师老张',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 92,
      points: 3200,
      totalHostings: 15,
      totalStays: 40,
      reviewRating: 4.8,
      reviewCount: 38,
      createdAt: '2023-03-20T00:00:00Z',
    } as UserType,
    title: '手机也能拍出大片！旅行摄影必学的10个技巧',
    category: '摄影技巧',
    content: '很多朋友问我，为什么用手机拍出来的照片总是不好看？其实只要掌握几个简单的技巧，手机也能拍出专业级别的旅行照片...',
    images: [],
    likeCount: 256,
    commentCount: 42,
    viewCount: 3150,
    liked: false,
    favorited: true,
    comments: [],
    createdAt: '2024-06-15T09:45:00Z',
  },
  {
    id: '4',
    authorId: '5',
    author: {
      id: '5',
      phone: '13800138005',
      nickname: '资深房东陈姐',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 98,
      points: 4500,
      totalHostings: 120,
      totalStays: 20,
      reviewRating: 5.0,
      reviewCount: 95,
      createdAt: '2022-12-01T00:00:00Z',
    } as UserType,
    title: '做了5年房东，分享如何让你的房源好评如潮',
    category: '房东分享',
    content: '从2019年开始做互助住宿房东，到现在已经5年了。这期间接待了来自全国各地的房客，也积累了一些经验。今天就和大家分享一下...',
    images: [],
    likeCount: 445,
    commentCount: 78,
    viewCount: 6780,
    liked: false,
    favorited: false,
    comments: [],
    createdAt: '2024-06-14T14:10:00Z',
  },
  {
    id: '5',
    authorId: '6',
    author: {
      id: '6',
      phone: '13800138006',
      nickname: '新手小白',
      avatar: '',
      idCardVerified: true,
      addressVerified: false,
      creditScore: 75,
      points: 300,
      totalHostings: 0,
      totalStays: 3,
      reviewRating: 4.5,
      reviewCount: 2,
      createdAt: '2024-05-01T00:00:00Z',
    } as UserType,
    title: '第一次使用互助住宿，超详细的新手使用指南',
    category: '新手入门',
    content: '作为一个刚接触互助住宿的新人，把我这一个月来的使用经验分享给大家。从注册、实名认证到第一次预订房源，全流程详细讲解...',
    images: [],
    likeCount: 189,
    commentCount: 34,
    viewCount: 2340,
    liked: false,
    favorited: false,
    comments: [],
    createdAt: '2024-06-13T11:25:00Z',
  },
  {
    id: '6',
    authorId: '2',
    author: {
      id: '2',
      phone: '13800138002',
      nickname: '旅行达人小王',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 95,
      points: 2500,
      totalHostings: 30,
      totalStays: 50,
      reviewRating: 4.9,
      reviewCount: 45,
      createdAt: '2023-06-01T00:00:00Z',
    } as UserType,
    title: '厦门鼓浪屿2日游小众路线，避开人潮',
    category: '旅行攻略',
    content: '鼓浪屿作为厦门的必去景点，总是人满为患。但其实只要选对路线和时间，也能体验到安静的海岛风情...',
    images: [],
    likeCount: 267,
    commentCount: 45,
    viewCount: 3890,
    liked: false,
    favorited: false,
    comments: [],
    createdAt: '2024-06-12T08:50:00Z',
  },
]

const hotTopics = [
  { id: '1', name: '云南旅行', count: 2380 },
  { id: '2', name: '成都美食', count: 1856 },
  { id: '3', name: '民宿推荐', count: 1523 },
  { id: '4', name: '摄影技巧', count: 1245 },
  { id: '5', name: '省钱攻略', count: 987 },
]

const activeUsers: (UserType & { postCount: number })[] = [
  {
    id: '5',
    phone: '13800138005',
    nickname: '资深房东陈姐',
    avatar: '',
    idCardVerified: true,
    addressVerified: true,
    creditScore: 98,
    points: 4500,
    totalHostings: 120,
    totalStays: 20,
    reviewRating: 5.0,
    reviewCount: 95,
    createdAt: '2022-12-01T00:00:00Z',
    postCount: 56,
  } as UserType & { postCount: number },
  {
    id: '2',
    phone: '13800138002',
    nickname: '旅行达人小王',
    avatar: '',
    idCardVerified: true,
    addressVerified: true,
    creditScore: 95,
    points: 2500,
    totalHostings: 30,
    totalStays: 50,
    reviewRating: 4.9,
    reviewCount: 45,
    createdAt: '2023-06-01T00:00:00Z',
    postCount: 48,
  } as UserType & { postCount: number },
  {
    id: '4',
    phone: '13800138004',
    nickname: '摄影师老张',
    avatar: '',
    idCardVerified: true,
    addressVerified: true,
    creditScore: 92,
    points: 3200,
    totalHostings: 15,
    totalStays: 40,
    reviewRating: 4.8,
    reviewCount: 38,
    createdAt: '2023-03-20T00:00:00Z',
    postCount: 42,
  } as UserType & { postCount: number },
  {
    id: '3',
    phone: '13800138003',
    nickname: '美食博主小李',
    avatar: '',
    idCardVerified: true,
    addressVerified: false,
    creditScore: 88,
    points: 1800,
    totalHostings: 5,
    totalStays: 30,
    reviewRating: 4.7,
    reviewCount: 25,
    createdAt: '2023-08-15T00:00:00Z',
    postCount: 35,
  } as UserType & { postCount: number },
]

export default function Forum() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeSort, setActiveSort] = useState('latest')

  const filteredPosts = mockPosts.filter((post) => {
    if (activeCategory === 'all') return true
    const categoryMap: Record<string, string> = {
      travel: '旅行攻略',
      food: '美食推荐',
      photo: '摄影技巧',
      host: '房东分享',
      beginner: '新手入门',
    }
    return post.category === categoryMap[activeCategory]
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (activeSort === 'hot') {
      return b.likeCount + b.commentCount * 2 - (a.likeCount + a.commentCount * 2)
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">社区论坛</h1>
            <p className="mt-1 text-sm text-gray-500">分享旅行故事，交流住宿经验</p>
          </div>
          <Link to="/forum/create">
            <Button leftIcon={<Plus className="h-4 w-4" />}>
              发布帖子
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition',
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-1 rounded-full bg-white p-1 border border-gray-200">
            {sortOptions.map((sort) => {
              const Icon = sort.icon
              return (
                <button
                  key={sort.id}
                  type="button"
                  onClick={() => setActiveSort(sort.id)}
                  className={cn(
                    'flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition',
                    activeSort === sort.id
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:bg-gray-100',
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {sort.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex gap-8">
          <div className="flex-1">
            <div className="grid gap-4 sm:grid-cols-2">
              {sortedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            {sortedPosts.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-gray-500">暂无相关帖子</p>
              </div>
            )}
          </div>

          <div className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  <h3 className="font-semibold text-gray-900">活跃用户排行</h3>
                </div>
                <div className="space-y-3">
                  {activeUsers.map((user, index) => (
                    <div key={user.id} className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold',
                          index === 0
                            ? 'bg-yellow-400 text-white'
                            : index === 1
                              ? 'bg-gray-300 text-white'
                              : index === 2
                                ? 'bg-orange-300 text-white'
                                : 'bg-gray-100 text-gray-600',
                        )}
                      >
                        {index + 1}
                      </span>
                      <Avatar src={user.avatar} name={user.nickname} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {user.nickname}
                        </p>
                        <p className="text-xs text-gray-500">{user.postCount} 篇帖子</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Hash className="h-5 w-5 text-pink-500" />
                  <h3 className="font-semibold text-gray-900">热门话题</h3>
                </div>
                <div className="space-y-2">
                  {hotTopics.map((topic, index) => (
                    <button
                      key={topic.id}
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 transition hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'text-sm font-medium',
                            index < 3 ? 'text-orange-500' : 'text-gray-500',
                          )}
                        >
                          #{index + 1}
                        </span>
                        <span className="text-sm text-gray-700">{topic.name}</span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {topic.count > 1000
                          ? `${(topic.count / 1000).toFixed(1)}k`
                          : topic.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Link to="/forum/create">
                <Button className="w-full" leftIcon={<Plus className="h-4 w-4" />}>
                  发布新帖子
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
