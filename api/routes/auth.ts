import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { generateToken, authRequired, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { User } from '../shared/types.js'

const router = Router()

router.post('/register', async (req: AuthRequest, res: Response): Promise<void> => {
  const { phone, password, nickname } = req.body

  if (!phone || !password || !nickname) {
    res.status(400).json({
      code: 400,
      message: '手机号、密码、昵称不能为空',
      data: null,
    })
    return
  }

  if (!/^1\d{10}$/.test(phone)) {
    res.status(400).json({
      code: 400,
      message: '手机号格式不正确',
      data: null,
    })
    return
  }

  if (password.length < 6) {
    res.status(400).json({
      code: 400,
      message: '密码长度至少6位',
      data: null,
    })
    return
  }

  const existingUser = store.users.findByPhone(phone)
  if (existingUser) {
    res.status(400).json({
      code: 400,
      message: '该手机号已被注册',
      data: null,
    })
    return
  }

  const now = new Date().toISOString()
  const newUser = store.users.create({
    phone,
    password,
    nickname,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(nickname)}`,
    bio: '',
    idCardVerified: false,
    addressVerified: false,
    creditScore: 700,
    points: 0,
    totalHostings: 0,
    totalStays: 0,
    reviewRating: 0,
    reviewCount: 0,
    createdAt: now,
  } as Omit<User, 'id' | 'createdAt'>)

  const token = generateToken(newUser.id)

  res.json({
    code: 200,
    message: '注册成功',
    data: {
      token,
      user: sanitizeUser(newUser),
    },
  })
})

router.post('/login', async (req: AuthRequest, res: Response): Promise<void> => {
  const { phone, password } = req.body

  if (!phone || !password) {
    res.status(400).json({
      code: 400,
      message: '手机号和密码不能为空',
      data: null,
    })
    return
  }

  const user = store.users.findByPhone(phone)
  if (!user) {
    res.status(401).json({
      code: 401,
      message: '手机号或密码错误',
      data: null,
    })
    return
  }

  if (user.password !== password) {
    res.status(401).json({
      code: 401,
      message: '手机号或密码错误',
      data: null,
    })
    return
  }

  const token = generateToken(user.id)

  res.json({
    code: 200,
    message: '登录成功',
    data: {
      token,
      user: sanitizeUser(user),
    },
  })
})

router.get('/me', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({
      code: 401,
      message: '未登录',
      data: null,
    })
    return
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: sanitizeUser(req.user),
  })
})

router.post('/logout', authRequired, async (_req: AuthRequest, res: Response): Promise<void> => {
  res.json({
    code: 200,
    message: '退出成功',
    data: null,
  })
})

export default router
