import { Router, type Response } from 'express'
import { store } from '../data/store.js'
import { authRequired, sanitizeUser, type AuthRequest } from '../middleware/auth.js'
import type { Conversation, Message, User } from '../shared/types.js'

const router = Router()

function populateConversationParticipants(conv: Conversation): Conversation {
  const participants = conv.participantIds
    .map((id) => store.users.findById(id))
    .filter((u): u is User => !!u)
    .map((u) => sanitizeUser(u) as unknown as User)

  const lastMessage = store.messages
    .filter((m) => m.conversationId === conv.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

  return {
    ...conv,
    participants,
    lastMessage,
  }
}

router.get('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const conversations = store.conversations
    .filter((c) => c.participantIds.includes(req.user!.id))
    .map((conv) => {
      const populated = populateConversationParticipants(conv)
      const unreadCount = store.messages.filter(
        (m) =>
          m.conversationId === conv.id &&
          m.senderId !== req.user!.id &&
          !m.read,
      ).length
      return { ...populated, unreadCount }
    })
    .sort((a, b) => {
      const aTime = a.lastMessage ? new Date(a.lastMessage.createdAt).getTime() : new Date(a.updatedAt).getTime()
      const bTime = b.lastMessage ? new Date(b.lastMessage.createdAt).getTime() : new Date(b.updatedAt).getTime()
      return bTime - aTime
    })

  res.json({
    code: 200,
    message: '获取成功',
    data: conversations,
  })
})

router.get('/:id/messages', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const conversation = store.conversations.findById(id)

  if (!conversation) {
    res.status(404).json({ code: 404, message: '会话不存在', data: null })
    return
  }

  if (!conversation.participantIds.includes(req.user.id)) {
    res.status(403).json({ code: 403, message: '无权限访问此会话', data: null })
    return
  }

  store.messages
    .filter(
      (m) =>
        m.conversationId === id && m.senderId !== req.user!.id && !m.read,
    )
    .forEach((m) => {
      store.messages.update(m.id, { read: true })
    })

  const messages = store.messages
    .filter((m) => m.conversationId === id)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  res.json({
    code: 200,
    message: '获取成功',
    data: messages,
  })
})

router.post('/:id/messages', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { id } = req.params
  const { content, type } = req.body

  if (!content) {
    res.status(400).json({ code: 400, message: '消息内容不能为空', data: null })
    return
  }

  const conversation = store.conversations.findById(id)
  if (!conversation) {
    res.status(404).json({ code: 404, message: '会话不存在', data: null })
    return
  }

  if (!conversation.participantIds.includes(req.user.id)) {
    res.status(403).json({ code: 403, message: '无权限发送消息到此会话', data: null })
    return
  }

  const now = new Date().toISOString()
  const newMessage = store.messages.create({
    conversationId: id,
    senderId: req.user.id,
    content,
    type: type || 'text',
    read: false,
    createdAt: now,
  } as Omit<Message, 'id' | 'createdAt'>)

  store.conversations.update(id, { updatedAt: now })

  res.json({
    code: 200,
    message: '发送成功',
    data: newMessage,
  })
})

router.post('/', authRequired, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ code: 401, message: '未登录', data: null })
    return
  }

  const { participantId, bookingId } = req.body

  if (!participantId) {
    res.status(400).json({ code: 400, message: '缺少参与者', data: null })
    return
  }

  if (participantId === req.user.id) {
    res.status(400).json({ code: 400, message: '不能与自己发起会话', data: null })
    return
  }

  const otherUser = store.users.findById(participantId)
  if (!otherUser) {
    res.status(404).json({ code: 404, message: '用户不存在', data: null })
    return
  }

  let conversation = store.conversations.filter(
    (c) =>
      c.participantIds.includes(req.user!.id) &&
      c.participantIds.includes(participantId) &&
      (bookingId ? c.bookingId === bookingId : !c.bookingId),
  )[0]

  const now = new Date().toISOString()
  if (!conversation) {
    conversation = store.conversations.create({
      participantIds: [req.user.id, participantId],
      unreadCount: 0,
      bookingId: bookingId || undefined,
      updatedAt: now,
    } as Omit<Conversation, 'id' | 'createdAt'>)
  }

  res.json({
    code: 200,
    message: '获取成功',
    data: populateConversationParticipants(conversation),
  })
})

export default router
