import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { Booking, Listing, User, Conversation } from '../shared/types.js'

const router = Router()

function populateBookingRelations(booking: Booking): Booking {
  const listing = store.listings.findById(booking.listingId)
  const guest = store.users.findById(booking.guestId)

  const result: Booking = { ...booking }
  if (listing) {
    const listingHost = store.users.findById(listing.hostId)
    result.listing = (listingHost ? { ...listing, host: sanitizeUser(listingHost) as unknown as User } : listing) as unknown as Listing
  }
  if (guest) {
    result.guest = sanitizeUser(guest) as unknown as User
  }
  return result
}

router.post('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { listingId, checkIn, checkOut, guests, message } = req.body

  if (!listingId || !checkIn || !checkOut || !guests) {
    res.status(400).json({ code: 400, message: '请填写完整的预约信息', data: null })
    return
  }

  const listing = store.listings.findById(listingId)
  if (!listing) {
    res.status(404).json({ code: 404, message: '房源不存在', data: null })
    return
  }

  if (listing.hostId === req.user.id) {
    res.status(400).json({ code: 400, message: '不能预约自己的房源', data: null })
    return
  }

  if (guests > listing.maxGuests) {
    res.status(400).json({ code: 400, message: `入住人数超出限制（最多${listing.maxGuests}人）`, data: null })
    return
  }

  const now = new Date().toISOString()
  const newBooking = store.bookings.create({
    listingId,
    guestId: req.user.id,
    hostId: listing.hostId,
    checkIn,
    checkOut,
    guests,
    message: message || '',
    status: 'pending',
    createdAt: now,
  } as Omit<Booking, 'id' | 'createdAt'>)

  const existingConv = store.conversations.filter(
    (c) =>
      c.participantIds.includes(req.user!.id) &&
      c.participantIds.includes(listing.hostId) &&
      c.bookingId === newBooking.id,
  )[0]

  if (!existingConv) {
    store.conversations.create({
      participantIds: [req.user.id, listing.hostId],
      unreadCount: 1,
      bookingId: newBooking.id,
      updatedAt: now,
    } as Omit<Conversation, 'id' | 'createdAt'>)
  }

  res.json({
    code: 200,
    message: '预约申请已提交',
    data: populateBookingRelations(newBooking),
  })
})

router.get('/mine', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const myBookings = store.bookings
    .filter((b) => b.guestId === req.user!.id)
    .map(populateBookingRelations)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: myBookings,
  })
})

router.get('/received', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const receivedBookings = store.bookings
    .filter((b) => b.hostId === req.user!.id)
    .map(populateBookingRelations)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: receivedBookings,
  })
})

router.put('/:id/status', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const { status, rejectReason } = req.body

  const booking = store.bookings.findById(id)
  if (!booking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  if (booking.hostId !== req.user.id) {
    res.status(403).json({ code: 403, message: '无权限处理此预约', data: null })
    return
  }

  if (!['accepted', 'rejected'].includes(status)) {
    res.status(400).json({ code: 400, message: '无效的状态', data: null })
    return
  }

  if (booking.status !== 'pending') {
    res.status(400).json({ code: 400, message: '只能处理待审核的预约', data: null })
    return
  }

  const updateData: Partial<Booking> = { status }
  if (status === 'rejected' && rejectReason) {
    updateData.rejectReason = rejectReason
  }

  const updatedBooking = store.bookings.update(id, updateData)
  if (!updatedBooking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: status === 'accepted' ? '已接受预约' : '已拒绝预约',
    data: populateBookingRelations(updatedBooking),
  })
})

router.put('/:id/complete', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const booking = store.bookings.findById(id)

  if (!booking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  if (booking.hostId !== req.user.id && booking.guestId !== req.user.id) {
    res.status(403).json({ code: 403, message: '无权限操作此预约', data: null })
    return
  }

  if (booking.status !== 'accepted') {
    res.status(400).json({ code: 400, message: '只能确认已接受的预约', data: null })
    return
  }

  const updatedBooking = store.bookings.update(id, { status: 'completed' })
  if (!updatedBooking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  const host = store.users.findById(booking.hostId)
  if (host) {
    store.users.update(host.id, {
      totalHostings: host.totalHostings + 1,
      points: host.points + 50,
    })
  }

  const guest = store.users.findById(booking.guestId)
  if (guest) {
    store.users.update(guest.id, {
      totalStays: guest.totalStays + 1,
      points: guest.points + 20,
    })
  }

  res.json({
    code: 200,
    message: '已确认完成',
    data: populateBookingRelations(updatedBooking),
  })
})

router.put('/:id/cancel', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const booking = store.bookings.findById(id)

  if (!booking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  if (booking.guestId !== req.user.id) {
    res.status(403).json({ code: 403, message: '无权限取消此预约', data: null })
    return
  }

  if (booking.status !== 'pending' && booking.status !== 'accepted') {
    res.status(400).json({ code: 400, message: '当前状态无法取消', data: null })
    return
  }

  const updatedBooking = store.bookings.update(id, { status: 'cancelled' })
  if (!updatedBooking) {
    res.status(404).json({ code: 404, message: '预约不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '已取消预约',
    data: populateBookingRelations(updatedBooking),
  })
})

export default router
