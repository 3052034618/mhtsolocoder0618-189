import { type Request, type Response, type NextFunction } from 'express'
import { store } from '../data/store.js'
import type { User } from '../shared/types.js'

export interface AuthRequest extends Request {
  user?: User
}

function encodeToken(userId: string): string {
  return Buffer.from(`user:${userId}`).toString('base64')
}

function decodeToken(token: string): string | null {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8')
    if (decoded.startsWith('user:')) {
      return decoded.slice(5)
    }
    return null
  } catch {
    return null
  }
}

export function generateToken(userId: string): string {
  return encodeToken(userId)
}

export function authRequired(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      code: 401,
      message: '未登录或登录已过期',
      data: null,
    })
    return
  }

  const token = authHeader.slice(7)
  const userId = decodeToken(token)
  if (!userId) {
    res.status(401).json({
      code: 401,
      message: '无效的登录凭证',
      data: null,
    })
    return
  }

  const user = store.users.findById(userId)
  if (!user) {
    res.status(401).json({
      code: 401,
      message: '用户不存在',
      data: null,
    })
    return
  }

  req.user = user
  next()
}

export function authOptional(req: AuthRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7)
    const userId = decodeToken(token)
    if (userId) {
      const user = store.users.findById(userId)
      if (user) {
        req.user = user
      }
    }
  }
  next()
}

export function sanitizeUser(user: User): Omit<User, 'password'> {
  const { password, ...rest } = user
  return rest
}
