import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, authOptional, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { Listing, ListingInput, Review, User } from '../shared/types.js'

const router = Router()

function populateListingHost(listing: Listing): Listing {
  const host = store.users.findById(listing.hostId)
  if (host) {
    return { ...listing, host: sanitizeUser(host) as unknown as User }
  }
  return listing
}

function populateReviewUser(review: Review): Review {
  const fromUser = store.users.findById(review.fromUserId)
  if (fromUser) {
    return { ...review, fromUser: sanitizeUser(fromUser) as unknown as User }
  }
  return review
}

router.get('/', authOptional, async (req: AuthRequest, res: Response): Promise<void> => {
  let listings = store.listings.filter((l) => l.status === 'published')

  const { city, type, minGuests, minRating, sort, keyword } = req.query

  if (city && typeof city === 'string') {
    listings = listings.filter((l) => l.city.includes(city))
  }

  if (type && typeof type === 'string') {
    const types = type.split(',')
    listings = listings.filter((l) => types.includes(l.type))
  }

  if (minGuests) {
    const guests = parseInt(minGuests as string, 10)
    if (!isNaN(guests)) {
      listings = listings.filter((l) => l.maxGuests >= guests)
    }
  }

  if (minRating) {
    const rating = parseFloat(minRating as string)
    if (!isNaN(rating)) {
      listings = listings.filter((l) => l.rating >= rating)
    }
  }

  if (keyword && typeof keyword === 'string') {
    const kw = keyword.toLowerCase()
    listings = listings.filter(
      (l) =>
        l.title.toLowerCase().includes(kw) ||
        l.description.toLowerCase().includes(kw) ||
        l.city.toLowerCase().includes(kw) ||
        l.address.toLowerCase().includes(kw),
    )
  }

  switch (sort) {
    case 'rating_desc':
      listings.sort((a, b) => b.rating - a.rating)
      break
    case 'rating_asc':
      listings.sort((a, b) => a.rating - b.rating)
      break
    case 'reviews_desc':
      listings.sort((a, b) => b.reviewCount - a.reviewCount)
      break
    case 'created_desc':
      listings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      break
    default:
      listings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const populated = listings.map(populateListingHost)

  res.json({
    code: 200,
    message: '获取成功',
    data: populated,
  })
})

router.get('/:id', authOptional, async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params
  const listing = store.listings.findById(id)

  if (!listing) {
    res.status(404).json({ code: 404, message: '房源不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: populateListingHost(listing),
  })
})

router.post('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const input = req.body as ListingInput

  if (!input.title || !input.city || !input.type) {
    res.status(400).json({ code: 400, message: '请填写必要信息', data: null })
    return
  }

  const now = new Date().toISOString()
  const newListing = store.listings.create({
    ...input,
    hostId: req.user.id,
    rating: 0,
    reviewCount: 0,
    status: 'published',
    createdAt: now,
  } as Omit<Listing, 'id' | 'createdAt'>)

  res.json({
    code: 200,
    message: '创建成功',
    data: populateListingHost(newListing),
  })
})

router.put('/:id', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const listing = store.listings.findById(id)

  if (!listing) {
    res.status(404).json({ code: 404, message: '房源不存在', data: null })
    return
  }

  if (listing.hostId !== req.user.id) {
    res.status(403).json({ code: 403, message: '无权限修改此房源', data: null })
    return
  }

  const updatedListing = store.listings.update(id, req.body as Partial<Listing>)
  if (!updatedListing) {
    res.status(404).json({ code: 404, message: '房源不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '更新成功',
    data: populateListingHost(updatedListing),
  })
})

router.get('/:id/reviews', async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params
  const listing = store.listings.findById(id)

  if (!listing) {
    res.status(404).json({ code: 404, message: '房源不存在', data: null })
    return
  }

  const reviews = store.reviews
    .filter((r) => r.listingId === id)
    .map(populateReviewUser)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: reviews,
  })
})

export default router
