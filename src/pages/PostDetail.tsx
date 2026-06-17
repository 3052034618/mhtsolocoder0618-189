import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Bookmark, Share2, ChevronLeft, Send, MessageCircle, Eye, UserPlus } from 'lucide-react'
import type { Post, Comment, User } from '@/types'
import { Avatar } from '@/components/User/Avatar'
import { CommentItem } from '@/components/Forum/CommentItem'
import { Button } from '@/components/Common/Button'
import { Container } from '@/components/Layout/Container'
import { cn } from '@/lib/utils'

const mockPost: Post = {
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
  } as User,
  title: '云南大理7天深度游攻略，带你玩转风花雪月',
  category: '旅行攻略',
  content: `大理是一个让人来了就不想走的地方。在这里，你可以感受到风花雪月的浪漫，也可以体验到白族文化的独特魅力。

## 行程概览

**Day 1：抵达大理 - 古城漫步**
- 下午抵达大理，入住古城附近的民宿
- 傍晚漫步大理古城，感受南诏国的历史韵味
- 推荐在古城内品尝白族特色美食：乳扇、饵块、酸辣鱼

**Day 2：洱海环游**
- 租一辆电动车或自行车，沿洱海环海西路骑行
- 途经喜洲古镇，参观白族民居
- 海舌公园拍照打卡
- 傍晚在双廊古镇看日落

**Day 3：苍山索道 - 天龙八部影视城**
- 上午乘坐苍山索道，俯瞰整个大理
- 下午游览天龙八部影视城
- 晚上体验白族三道茶

## 住宿推荐

我这次住的是一家互助住宿平台上的白族特色民宿，房东非常热情，房间干净整洁，就在古城边上，出行非常方便。房东还给我推荐了很多本地人常去的美食店，省去了做攻略的时间。

## 注意事项

1. 大理紫外线很强，一定要做好防晒
2. 早晚温差大，记得带件外套
3. 洱海骑行注意安全，遵守交通规则
4. 尊重当地白族的风俗习惯

希望这篇攻略能帮到大家，祝你们在大理玩得开心！`,
  images: [],
  likeCount: 328,
  commentCount: 56,
  viewCount: 2890,
  liked: false,
  favorited: false,
  comments: [],
  createdAt: '2024-06-17T10:30:00Z',
}

const mockComments: Comment[] = [
  {
    id: 'c1',
    postId: '1',
    authorId: '3',
    author: {
      id: '3',
      phone: '13800138003',
      nickname: '背包客小李',
      avatar: '',
      idCardVerified: true,
      addressVerified: true,
      creditScore: 88,
      points: 1200,
      totalHostings: 5,
      totalStays: 25,
      reviewRating: 4.7,
      reviewCount: 18,
      createdAt: '2023-09-01T00:00:00Z',
    } as User,
    content: '攻略写得太详细了！正准备下个月去大理，收藏了。请问洱海骑行一圈大概需要多长时间？',
    likes: 23,
    createdAt: '2024-06-17T11:20:00Z',
  },
  {
    id: 'c2',
    postId: '1',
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
    } as User,
    content: '双廊的日落真的绝美！推荐大家一定要去看看。另外，喜洲古镇的破酥粑粑也非常好吃，别忘了尝尝。',
    likes: 45,
    createdAt: '2024-06-17T12:45:00Z',
  },
  {
    id: 'c3',
    postId: '1',
    authorId: '5',
    author: {
      id: '5',
      phone: '13800138005',
      nickname: '文艺女青年',
      avatar: '',
      idCardVerified: true,
      addressVerified: false,
      creditScore: 82,
      points: 800,
      totalHostings: 0,
      totalStays: 15,
      reviewRating: 4.6,
      reviewCount: 10,
      createdAt: '2024-01-10T00:00:00Z',
    } as User,
    content: '去年去过大理，真的是一个很治愈的地方。看了这篇攻略，又想再去一次了！',
    likes: 12,
    createdAt: '2024-06-17T14:30:00Z',
  },
]

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const [liked, setLiked] = useState(mockPost.liked)
  const [likeCount, setLikeCount] = useState(mockPost.likeCount)
  const [favorited, setFavorited] = useState(mockPost.favorited)
  const [following, setFollowing] = useState(false)
  const [commentInput, setCommentInput] = useState('')
  const [comments, setComments] = useState<Comment[]>(mockComments)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1)
    } else {
      setLikeCount(likeCount + 1)
    }
    setLiked(!liked)
  }

  const handleFavorite = () => {
    setFavorited(!favorited)
  }

  const handleShare = () => {
    alert('分享功能开发中...')
  }

  const handleSubmitComment = () => {
    if (!commentInput.trim()) return

    const newComment: Comment = {
      id: `c${Date.now()}`,
      postId: id || '1',
      authorId: '1',
      author: {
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
      } as User,
      content: commentInput.trim(),
      likes: 0,
      createdAt: new Date().toISOString(),
    }

    setComments([newComment, ...comments])
    setCommentInput('')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <Link
          to="/forum"
          className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ChevronLeft className="h-4 w-4" />
          返回论坛
        </Link>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {mockPost.images.length > 0 && (
            <div className="aspect-video w-full overflow-hidden bg-gray-100">
              <img
                src={mockPost.images[0]}
                alt={mockPost.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            <div className="mb-4">
              <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                {mockPost.category}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              {mockPost.title}
            </h1>

            <div className="mt-6 flex items-center justify-between border-b border-gray-100 pb-6">
              <div className="flex items-center gap-3">
                <Link to={`/users/${mockPost.author.id}`}>
                  <Avatar
                    src={mockPost.author.avatar}
                    name={mockPost.author.nickname}
                    size="lg"
                  />
                </Link>
                <div>
                  <Link
                    to={`/users/${mockPost.author.id}`}
                    className="font-medium text-gray-900 hover:text-orange-500"
                  >
                    {mockPost.author.nickname}
                  </Link>
                  <p className="text-sm text-gray-500">
                    {formatDate(mockPost.createdAt)}
                  </p>
                </div>
              </div>
              <Button
                variant={following ? 'outline' : 'primary'}
                size="sm"
                onClick={() => setFollowing(!following)}
                leftIcon={!following && <UserPlus className="h-4 w-4" />}
              >
                {following ? '已关注' : '关注'}
              </Button>
            </div>

            <div className="mt-6">
              <div className="prose prose-gray max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
                {mockPost.content}
              </div>

              {mockPost.images.length > 1 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {mockPost.images.slice(1).map((img, index) => (
                    <div
                      key={index}
                      className="aspect-video overflow-hidden rounded-xl bg-gray-100"
                    >
                      <img
                        src={img}
                        alt={`配图 ${index + 2}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={handleLike}
                  className={cn(
                    'flex items-center gap-1.5 transition',
                    liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500',
                  )}
                >
                  <Heart className={cn('h-5 w-5', liked && 'fill-red-500')} />
                  <span className="text-sm font-medium">{likeCount}</span>
                </button>
                <button
                  type="button"
                  onClick={handleFavorite}
                  className={cn(
                    'flex items-center gap-1.5 transition',
                    favorited ? 'text-yellow-500' : 'text-gray-500 hover:text-yellow-500',
                  )}
                >
                  <Bookmark className={cn('h-5 w-5', favorited && 'fill-yellow-500')} />
                  <span className="text-sm font-medium">收藏</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-gray-500 transition hover:text-gray-700"
                >
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm font-medium">分享</span>
                </button>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Eye className="h-4 w-4" />
                <span>{mockPost.viewCount} 阅读</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <MessageCircle className="h-5 w-5" />
            评论 ({comments.length})
          </h2>

          <div className="mb-8">
            <div className="flex gap-3">
              <Avatar name="我" size="sm" />
              <div className="flex-1">
                <textarea
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="写下你的评论..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
                <div className="mt-3 flex justify-end">
                  <Button
                    onClick={handleSubmitComment}
                    disabled={!commentInput.trim()}
                    leftIcon={<Send className="h-4 w-4" />}
                  >
                    发表评论
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>

          {comments.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              暂无评论，快来抢沙发吧～
            </div>
          )}

          {comments.length > 3 && (
            <div className="mt-6 flex justify-center">
              <Button variant="outline">查看更多评论</Button>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
