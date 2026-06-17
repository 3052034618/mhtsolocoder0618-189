import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { CreditDetail, CreditBreakdown, CreditHistoryItem, Listing, VerifyRequest, User } from '../shared/types.js'

const router = Router()

function populateListingHost(listing: Listing): Listing {
  const host = store.users.findById(listing.hostId)
  if (host) {
    return { ...listing, host: sanitizeUser(host) as unknown as User }
  }
  return listing
}

router.get('/me', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: sanitizeUser(req.user),
  })
})

router.put('/me', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { nickname, avatar, bio } = req.body
  const updateData: Partial<typeof req.user> = {}

  if (nickname !== undefined) updateData.nickname = nickname
  if (avatar !== undefined) updateData.avatar = avatar
  if (bio !== undefined) updateData.bio = bio

  const updatedUser = store.users.update(req.user.id, updateData)
  if (!updatedUser) {
    res.status(404).json({ code: 404, message: '用户不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '更新成功',
    data: sanitizeUser(updatedUser),
  })
})

router.post('/verify', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { realName, idCard } = req.body as VerifyRequest

  if (!realName || !idCard) {
    res.status(400).json({ code: 400, message: '请填写完整的实名信息', data: null })
    return
  }

  if (!/^\d{17}[\dXx]$/.test(idCard)) {
    res.status(400).json({ code: 400, message: '身份证号格式不正确', data: null })
    return
  }

  const updatedUser = store.users.update(req.user.id, {
    realName,
    idCard,
    idCardVerified: true,
  })

  if (!updatedUser) {
    res.status(404).json({ code: 404, message: '用户不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '实名认证提交成功',
    data: {
      idCardVerified: true,
    },
  })
})

router.get('/me/listings', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const myListings = store.listings
    .filter((l) => l.hostId === req.user!.id)
    .map(populateListingHost)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: myListings,
  })
})

router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params
  const user = store.users.findById(id)

  if (!user) {
    res.status(404).json({ code: 404, message: '用户不存在', data: null })
    return
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: sanitizeUser(user),
  })
})

router.get('/me/credit', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const breakdown: CreditBreakdown[] = [
    { category: '身份认证', score: req.user.idCardVerified ? 150 : 50, description: '完成实名认证可获得更高分数' },
    { category: '地址认证', score: req.user.addressVerified ? 100 : 30, description: '完成地址认证可获得更高分数' },
    { category: '历史评价', score: Math.min(200, req.user.reviewCount * 10 + req.user.reviewRating * 30), description: '根据历史评价数量和评分计算' },
    { category: '接单次数', score: Math.min(200, req.user.totalHostings * 5), description: '作为房东成功接待的次数' },
    { category: '入住次数', score: Math.min(150, req.user.totalStays * 4), description: '作为房客成功入住的次数' },
    { category: '账户活跃', score: Math.min(200, Math.floor(req.user.points / 20)), description: '根据积分和账户活跃度计算' },
  ]

  const history: CreditHistoryItem[] = [
    { date: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString(), change: 5, reason: '完成一次入住' },
    { date: new Date(Date.now() - 14 * 24 * 3600 * 1000).toISOString(), change: 10, reason: '获得一条好评' },
    { date: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(), change: 15, reason: '完成实名认证' },
  ]

  const creditDetail: CreditDetail = {
    currentScore: req.user.creditScore,
    maxScore: 1000,
    breakdown,
    history,
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: creditDetail,
  })
})

export default router
