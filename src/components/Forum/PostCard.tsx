import { Link } from 'react-router-dom'
import { Heart, MessageCircle, Eye } from 'lucide-react'
import type { Post } from '@/types'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/User/Avatar'

interface PostCardProps {
  post: Post
  className?: string
}

export function PostCard({ post, className }: PostCardProps) {
  const coverImage = post.images?.[0]

  return (
    <Link
      to={`/forum/${post.id}`}
      className={cn(
        'group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md',
        className,
      )}
    >
      {coverImage && (
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img
            src={coverImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
            {post.category}
          </span>
        </div>

        <h3 className="line-clamp-2 text-base font-semibold text-gray-900 transition group-hover:text-orange-500">
          {post.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-gray-500">{post.content}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar
              src={post.author.avatar}
              name={post.author.nickname}
              size="xs"
            />
            <span className="text-sm text-gray-600">{post.author.nickname}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              <span>{post.likeCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              <span>{post.commentCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{post.viewCount}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
