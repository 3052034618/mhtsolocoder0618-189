import { useState, useRef, useEffect } from 'react'
import { Search, Plus, Send, Smile, Image, MessageCircle } from 'lucide-react'
import type { Conversation, Message, User } from '@/types'
import { Avatar } from '@/components/User/Avatar'
import { EmptyState } from '@/components/Common/EmptyState'
import { useAuthStore } from '@/store/useAuthStore'

const mockConversations: Conversation[] = [
  {
    id: '1',
    participants: [
      {
        id: '2',
        phone: '13800138002',
        nickname: '张三',
        avatar: '',
        idCardVerified: true,
        addressVerified: true,
        creditScore: 95,
        points: 1200,
        totalHostings: 25,
        totalStays: 10,
        reviewRating: 4.8,
        reviewCount: 20,
        createdAt: '2024-01-01T00:00:00Z',
      } as User,
    ],
    lastMessage: {
      id: 'm1',
      conversationId: '1',
      senderId: '2',
      content: '好的，明天见！我会准备好的。',
      type: 'text',
      read: false,
      createdAt: '2024-06-17T15:30:00Z',
    },
    unreadCount: 2,
    updatedAt: '2024-06-17T15:30:00Z',
  },
  {
    id: '2',
    participants: [
      {
        id: '3',
        phone: '13800138003',
        nickname: '李四',
        avatar: '',
        idCardVerified: true,
        addressVerified: false,
        creditScore: 88,
        points: 800,
        totalHostings: 15,
        totalStays: 5,
        reviewRating: 4.5,
        reviewCount: 12,
        createdAt: '2024-02-01T00:00:00Z',
      } as User,
    ],
    lastMessage: {
      id: 'm2',
      conversationId: '2',
      senderId: '3',
      content: '请问房源还可以预订吗？',
      type: 'text',
      read: true,
      createdAt: '2024-06-16T10:20:00Z',
    },
    unreadCount: 0,
    updatedAt: '2024-06-16T10:20:00Z',
  },
  {
    id: '3',
    participants: [
      {
        id: '4',
        phone: '13800138004',
        nickname: '王五',
        avatar: '',
        idCardVerified: true,
        addressVerified: true,
        creditScore: 92,
        points: 2000,
        totalHostings: 40,
        totalStays: 30,
        reviewRating: 4.9,
        reviewCount: 35,
        createdAt: '2023-12-01T00:00:00Z',
      } as User,
    ],
    lastMessage: {
      id: 'm3',
      conversationId: '3',
      senderId: '1',
      content: '感谢您的入住，期待下次再见！',
      type: 'text',
      read: true,
      createdAt: '2024-06-15T18:45:00Z',
    },
    unreadCount: 0,
    updatedAt: '2024-06-15T18:45:00Z',
  },
]

const mockMessages: Message[] = [
  {
    id: 'm1-1',
    conversationId: '1',
    senderId: '2',
    content: '你好，我想咨询一下你的房源',
    type: 'text',
    read: true,
    createdAt: '2024-06-17T14:00:00Z',
  },
  {
    id: 'm1-2',
    conversationId: '1',
    senderId: '1',
    content: '你好！请问有什么可以帮您的？',
    type: 'text',
    read: true,
    createdAt: '2024-06-17T14:05:00Z',
  },
  {
    id: 'm1-3',
    conversationId: '1',
    senderId: '2',
    content: '我想问一下6月20日到22日还有空房吗？两个人入住。',
    type: 'text',
    read: true,
    createdAt: '2024-06-17T14:10:00Z',
  },
  {
    id: 'm1-4',
    conversationId: '1',
    senderId: '1',
    content: '有的，这两天正好空着。请问您对房源有什么特殊要求吗？',
    type: 'text',
    read: true,
    createdAt: '2024-06-17T14:15:00Z',
  },
  {
    id: 'm1-5',
    conversationId: '1',
    senderId: '2',
    content: '好的，明天见！我会准备好的。',
    type: 'text',
    read: false,
    createdAt: '2024-06-17T15:30:00Z',
  },
]

export default function Messages() {
  const { user } = useAuthStore()
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const isToday = date.toDateString() === now.toDateString()
    const isYesterday = new Date(now.getTime() - 86400000).toDateString() === date.toDateString()

    if (isToday) {
      return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }
    if (isYesterday) {
      return '昨天'
    }
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation)
    setMessages(mockMessages.filter((m) => m.conversationId === conversation.id))
  }

  const handleSendMessage = () => {
    if (!inputValue.trim() || !selectedConversation) return

    const newMessage: Message = {
      id: `m${Date.now()}`,
      conversationId: selectedConversation.id,
      senderId: user?.id || '1',
      content: inputValue.trim(),
      type: 'text',
      read: false,
      createdAt: new Date().toISOString(),
    }

    setMessages([...messages, newMessage])
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const filteredConversations = mockConversations.filter((conv) => {
    const otherUser = conv.participants[0]
    return otherUser.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const getOtherUser = (conv: Conversation) => conv.participants[0]

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
      <div className="flex w-80 flex-col border-r border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">消息</h2>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 text-white transition hover:from-orange-600 hover:to-pink-600"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索联系人..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.length === 0 ? (
            <EmptyState title="暂无会话" description="开始新的聊天吧" />
          ) : (
            filteredConversations.map((conv) => {
              const otherUser = getOtherUser(conv)
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleSelectConversation(conv)}
                  className={`flex w-full items-center gap-3 border-b border-gray-100 p-4 text-left transition hover:bg-gray-50 ${selectedConversation?.id === conv.id ? 'bg-orange-50' : ''}`}
                >
                  <div className="relative">
                    <Avatar src={otherUser.avatar} name={otherUser.nickname} size="md" />
                    {conv.unreadCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {conv.unreadCount > 99 ? '99+' : conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {otherUser.nickname}
                      </p>
                      <span className="shrink-0 text-xs text-gray-400">
                        {formatTime(conv.lastMessage.createdAt)}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-sm ${conv.lastMessage.read ? 'text-gray-500' : 'font-medium text-gray-900'}`}
                    >
                      {conv.lastMessage.content}
                    </p>
                  </div>
                </button>
              )
            })
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        {selectedConversation ? (
          <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <div className="flex items-center gap-3">
                <Avatar
                  src={getOtherUser(selectedConversation).avatar}
                  name={getOtherUser(selectedConversation).nickname}
                  size="md"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    {getOtherUser(selectedConversation).nickname}
                  </p>
                  <p className="text-sm text-gray-500">在线</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isOwn = msg.senderId === user?.id || msg.senderId === '1'
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isOwn && (
                        <Avatar
                          src={getOtherUser(selectedConversation).avatar}
                          name={getOtherUser(selectedConversation).nickname}
                          size="sm"
                          className="mr-2 mt-1"
                        />
                      )}
                      <div
                        className={`max-w-xs rounded-2xl px-4 py-2 ${isOwn ? 'rounded-br-md bg-gradient-to-r from-orange-500 to-pink-500 text-white' : 'rounded-bl-md bg-white text-gray-900 shadow-sm'}`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                          {msg.content}
                        </p>
                        <p
                          className={`mt-1 text-right text-xs ${isOwn ? 'text-white/70' : 'text-gray-400'}`}
                        >
                          {formatTime(msg.createdAt)}
                        </p>
                      </div>
                    </div>
                  )
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="border-t border-gray-200 bg-white p-4">
              <div className="flex items-end gap-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                  >
                    <Smile className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                  >
                    <Image className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex-1">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="输入消息..."
                    rows={1}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="flex h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 px-4 text-sm font-medium text-white transition hover:from-orange-600 hover:to-pink-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  发送
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <MessageCircle className="h-10 w-10" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">选择一个会话开始聊天</h3>
            <p className="mt-2 text-sm text-gray-500">从左侧选择一个联系人</p>
          </div>
        )}
      </div>
    </div>
  )
}
