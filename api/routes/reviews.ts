import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { Review, User } from '../shared/types.js'

const router = Router()

function populateReviewFromUser(review: Review): Review {
  const fromUser = store.users.findById(review.fromUserId)
  if (fromUser) {
    return { ...review, fromUser: sanitizeUser(fromUser) as unknown as User }
  }
  return review
}

router.post('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const {
    bookingId,
    toUserId,
    listingId,
    rating,
    cleanliness,
    accuracy,
    communication,
    location,
    comment,
    images,
  } = req.body

  if (!bookingId || !toUserId || !rating || !comment) {
    res.status(400).json({ code: 400, message: '请填写完整的评价信息', data: null })
    return
  }

  if (rating < 1 || rating > 5) {
    res.status(400).json({ code: 400, message: '评分必须在1-5之间', data: null })
    return
  }

  const booking = store.bookings.findById(bookingId)
  if (!booking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  if (booking.guestId !== req.user.id && booking.hostId !== req.user.id) {
    res.status(403).json({ code: 403, message: '无权限评价此预约', data: null })
    return
  }

  if (booking.status !== 'completed') {
    res.status(400).json({ code: 400, message: '只能评价已完成的预约', data: null })
    return
  }

  const toUser = store.users.findById(toUserId)
  if (!toUser) {
    res.status(404).json({ code: 404, message: '被评价用户不存在', data: null })
    return
  }

  const existingReview = store.reviews.filter(
    (r) => r.bookingId === bookingId && r.fromUserId === req.user!.id,
  )[0]
  if (existingReview) {
    res.status(400).json({ code: 400, message: '您已评价过此预约', data: null })
    return
  }

  const now = new Date().toISOString()
  const newReview = store.reviews.create({
    bookingId,
    fromUserId: req.user.id,
    toUserId,
    listingId: listingId || undefined,
    rating,
    cleanliness: cleanliness || undefined,
    accuracy: accuracy || undefined,
    communication: communication || undefined,
    location: location || undefined,
    comment,
    images: images || [],
    createdAt: now,
  } as Omit<Review, 'id' | 'createdAt'>)

  const toUserReviews = store.reviews.filter((r) => r.toUserId === toUserId)
  const avgRating =
    toUserReviews.reduce((sum, r) => sum + r.rating, 0) / toUserReviews.length

  store.users.update(toUserId, {
    reviewRating: Math.round(avgRating * 10) / 10,
    reviewCount: toUserReviews.length,
  })

  if (listingId) {
    const listing = store.listings.findById(listingId)
    if (listing) {
      const listingReviews = store.reviews.filter((r) => r.listingId === listingId)
      const avgListingRating =
        listingReviews.reduce((sum, r) => sum + r.rating, 0) / listingReviews.length
      store.listings.update(listingId, {
        rating: Math.round(avgListingRating * 10) / 10,
        reviewCount: listingReviews.length,
      })
    }
  }

  res.json({
    code: 200,
    message: '评价发表成功',
    data: populateReviewFromUser(newReview),
  })
})

router.get('/user/:userId', async (req: AuthRequest, res: Response): Promise<void> => {
  const { userId } = req.params

  const user = store.users.findById(userId)
  if (!user) {
    res.status(404).json({ code: 404, message: '用户不存在', data: null })
    return
  }

  const reviews = store.reviews
    .filter((r) => r.toUserId === userId)
    .map(populateReviewFromUser)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: reviews,
  })
})

export default router
