import { useState } from 'react'
import { Heart, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Comment } from '@/types'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/User/Avatar'

interface CommentItemProps {
  comment: Comment
  onReply?: (commentId: string) => void
  className?: string
}

export function CommentItem({ comment, onReply, className }: CommentItemProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(comment.likes)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    if (liked) {
      setLikeCount(likeCount - 1)
    } else {
      setLikeCount(likeCount + 1)
    }
    setLiked(!liked)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
    return date.toLocaleDateString('zh-CN')
  }

  return (
    <div className={cn('flex gap-3 py-4', className)}>
      <Link to={`/users/${comment.authorId}`} className="shrink-0">
        <Avatar
          src={comment.author.avatar}
          name={comment.author.nickname}
          size="sm"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link
            to={`/users/${comment.authorId}`}
            className="text-sm font-medium text-gray-900 hover:text-orange-500"
          >
            {comment.author.nickname}
          </Link>
          <span className="text-xs text-gray-400">
            {formatDate(comment.createdAt)}
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap break-words">
          {comment.content}
        </p>

        <div className="mt-2 flex items-center gap-4">
          <button
            type="button"
            onClick={handleLike}
            className={cn(
              'flex items-center gap-1 text-sm transition',
              liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500',
            )}
          >
            <Heart
              className={cn('h-4 w-4', liked && 'fill-red-500')}
            />
            <span>{likeCount > 0 ? likeCount : '点赞'}</span>
          </button>

          {onReply && (
            <button
              type="button"
              onClick={() => onReply(comment.id)}
              className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-orange-500"
            >
              <MessageCircle className="h-4 w-4" />
              <span>回复</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
