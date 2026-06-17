import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthResponse, LoginRequest, RegisterRequest } from '../types'
import { api } from '../utils/api'

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
  clearError: () => void
  fetchCurrentUser: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null })
        try {
          const data = await api.post<AuthResponse>('/auth/login', credentials)
          localStorage.setItem('token', data.token)
          set({ user: data.user, token: data.token, isLoading: false })
        } catch (err) {
          const message = err instanceof Error ? err.message : '登录失败'
          set({ error: message, isLoading: false })
          throw err
        }
      },

      register: async (data: RegisterRequest) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post<AuthResponse>('/auth/register', data)
          localStorage.setItem('token', response.token)
          set({ user: response.user, token: response.token, isLoading: false })
        } catch (err) {
          const message = err instanceof Error ? err.message : '注册失败'
          set({ error: message, isLoading: false })
          throw err
        }
      },

      logout: () => {
        localStorage.removeItem('token')
        set({ user: null, token: null, error: null })
      },

      setUser: (user: User) => {
        set({ user })
      },

      clearError: () => {
        set({ error: null })
      },

      fetchCurrentUser: async () => {
        const { token } = get()
        if (!token) return

        set({ isLoading: true, error: null })
        try {
          const user = await api.get<User>('/users/me')
          set({ user, isLoading: false })
        } catch (err) {
          const message = err instanceof Error ? err.message : '获取用户信息失败'
          set({ error: message, isLoading: false })
          if (err instanceof Error && err.message.includes('401')) {
            get().logout()
          }
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
)
