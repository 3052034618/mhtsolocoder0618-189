import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, authOptional, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { Post, Comment, User } from '../shared/types.js'

const router = Router()

const userLikedPosts = new Map<string, Set<string>>()
const userFavoritedPosts = new Map<string, Set<string>>()

function populatePostAuthor(post: Post, currentUserId?: string): Post {
  const author = store.users.findById(post.authorId)
  const result: Post = { ...post }
  if (author) {
    result.author = sanitizeUser(author) as unknown as User
  }
  if (currentUserId) {
    result.liked = userLikedPosts.get(currentUserId)?.has(post.id) || false
    result.favorited = userFavoritedPosts.get(currentUserId)?.has(post.id) || false
  }
  return result
}

function populateCommentAuthor(comment: Comment): Comment {
  const author = store.users.findById(comment.authorId)
  if (author) {
    return { ...comment, author: sanitizeUser(author) as unknown as User }
  }
  return comment
}

router.get('/', authOptional, async (req: AuthRequest, res: Response): Promise<void> => {
  const { category, sort, keyword } = req.query
  let posts = store.posts.findAll()

  if (category && typeof category === 'string' && category !== '全部') {
    posts = posts.filter((p) => p.category === category)
  }

  if (keyword && typeof keyword === 'string') {
    const kw = keyword.toLowerCase()
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.content.toLowerCase().includes(kw) ||
        p.category.toLowerCase().includes(kw),
    )
  }

  switch (sort) {
    case 'hot':
      posts.sort((a, b) => b.likeCount + b.commentCount * 2 - (a.likeCount + a.commentCount * 2))
      break
    case 'views':
      posts.sort((a, b) => b.viewCount - a.viewCount)
      break
    case 'latest':
    default:
      posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const currentUserId = req.user?.id
  const populated = posts.map((p) => populatePostAuthor(p, currentUserId))

  res.json({
    code: 200,
    message: '获取成功',
    data: populated,
  })
})

router.get('/:id', authOptional, async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params
  const post = store.posts.findById(id)

  if (!post) {
    res.status(404).json({ code: 404, message: '帖子不存在', data: null })
    return
  }

  store.posts.update(id, { viewCount: post.viewCount + 1 })

  const comments = store.comments
    .filter((c) => c.postId === id)
    .map(populateCommentAuthor)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  const currentUserId = req.user?.id
  const populatedPost = populatePostAuthor(
    { ...post, viewCount: post.viewCount + 1, comments },
    currentUserId,
  )

  res.json({
    code: 200,
    message: '获取成功',
    data: populatedPost,
  })
})

router.post('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { title, category, content, images } = req.body

  if (!title || !category || !content) {
    res.status(400).json({ code: 400, message: '请填写完整的帖子信息', data: null })
    return
  }

  const now = new Date().toISOString()
  const newPost = store.posts.create({
    authorId: req.user.id,
    title,
    category,
    content,
    images: images || [],
    likeCount: 0,
    commentCount: 0,
    viewCount: 0,
    liked: false,
    favorited: false,
    createdAt: now,
  } as Omit<Post, 'id' | 'createdAt'>)

  res.json({
    code: 200,
    message: '发布成功',
    data: populatePostAuthor(newPost, req.user.id),
  })
})

router.post('/:id/comments', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const { content, parentCommentId } = req.body

  if (!content) {
    res.status(400).json({ code: 400, message: '评论内容不能为空', data: null })
    return
  }

  const post = store.posts.findById(id)
  if (!post) {
    res.status(404).json({ code: 404, message: '帖子不存在', data: null })
    return
  }

  const now = new Date().toISOString()
  const newComment = store.comments.create({
    postId: id,
    authorId: req.user.id,
    content,
    parentCommentId: parentCommentId || undefined,
    likes: 0,
    createdAt: now,
  } as Omit<Comment, 'id' | 'createdAt'>)

  store.posts.update(id, { commentCount: post.commentCount + 1 })

  res.json({
    code: 200,
    message: '评论成功',
    data: populateCommentAuthor(newComment),
  })
})

router.post('/:id/like', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const post = store.posts.findById(id)

  if (!post) {
    res.status(404).json({ code: 404, message: '帖子不存在', data: null })
    return
  }

  const userId = req.user.id
  if (!userLikedPosts.has(userId)) {
    userLikedPosts.set(userId, new Set())
  }
  const likedSet = userLikedPosts.get(userId)!
  let liked: boolean
  let newLikeCount: number

  if (likedSet.has(id)) {
    likedSet.delete(id)
    liked = false
    newLikeCount = Math.max(0, post.likeCount - 1)
  } else {
    likedSet.add(id)
    liked = true
    newLikeCount = post.likeCount + 1
  }

  store.posts.update(id, { likeCount: newLikeCount })

  res.json({
    code: 200,
    message: liked ? '点赞成功' : '取消点赞成功',
    data: { liked, likeCount: newLikeCount },
  })
})

router.post('/:id/favorite', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const post = store.posts.findById(id)

  if (!post) {
    res.status(404).json({ code: 404, message: '帖子不存在', data: null })
    return
  }

  const userId = req.user.id
  if (!userFavoritedPosts.has(userId)) {
    userFavoritedPosts.set(userId, new Set())
  }
  const favoritedSet = userFavoritedPosts.get(userId)!
  let favorited: boolean

  if (favoritedSet.has(id)) {
    favoritedSet.delete(id)
    favorited = false
  } else {
    favoritedSet.add(id)
    favorited = true
  }

  res.json({
    code: 200,
    message: favorited ? '收藏成功' : '取消收藏成功',
    data: { favorited },
  })
})

router.get('/me/favorites', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const favoritedSet = userFavoritedPosts.get(req.user.id) || new Set<string>()
  const favoritePosts = store.posts
    .filter((p) => favoritedSet.has(p.id))
    .map((p) => populatePostAuthor(p, req.user!.id))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: favoritePosts,
  })
})

export default router
