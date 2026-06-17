import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Phone, Mail, Lock, Eye, EyeOff, Globe, Users, Home, Shield } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'

export default function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error, user, clearError } = useAuthStore()
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formError, setFormError] = useState<{ account?: string; password?: string }>({})

  useEffect(() => {
    if (user) {
      navigate('/')
    }
    return () => clearError()
  }, [user, navigate, clearError])

  const isEmail = account.includes('@')

  const validateForm = () => {
    const errors: { account?: string; password?: string } = {}
    if (!account.trim()) {
      errors.account = '请输入手机号或邮箱'
    } else if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account)) {
      errors.account = '请输入有效的邮箱地址'
    } else if (!isEmail && !/^1[3-9]\d{9}$/.test(account)) {
      errors.account = '请输入有效的手机号'
    }
    if (!password) {
      errors.password = '请输入密码'
    } else if (password.length < 6) {
      errors.password = '密码至少6位'
    }
    setFormError(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      await login({ phone: account, password })
      navigate('/')
    } catch {
    }
  }

  const features = [
    { icon: Globe, title: '全球房源', desc: '覆盖320+城市的优质房源' },
    { icon: Users, title: '真实社区', desc: '12,580+实名认证用户' },
    { icon: Home, title: '免费换宿', desc: '互助住宿，零费用体验' },
    { icon: Shield, title: '安全保障', desc: '信用体系+平台保障' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen">
        <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 lg:flex">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20cozy%20home%20interior%20warm%20lighting%20modern%20design&image_size=portrait_4_3)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="relative flex h-full flex-col justify-between p-12 text-white">
            <div>
              <Link to="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <span className="text-xl font-bold">住</span>
                </div>
                <span className="text-2xl font-bold">互助住宿</span>
              </Link>
            </div>
            <div>
              <h2 className="text-4xl font-bold leading-tight">
                以宿会友<br />免费换宿游天下
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/80">
                加入互助住宿社区，与全球旅行者交换房源，体验不一样的旅行方式
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6">
                {features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{feature.title}</div>
                      <div className="text-sm text-white/70">{feature.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-white/60">© 2024 互助住宿. All rights reserved.</p>
          </div>
        </div>

        <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">欢迎回来</h1>
              <p className="mt-2 text-gray-500">登录你的账号，继续换宿之旅</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="手机号/邮箱"
                type="text"
                placeholder="请输入手机号或邮箱"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                prefixIcon={isEmail ? <Mail className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
                error={formError.account}
              />

              <Input
                label="密码"
                type={showPassword ? 'text' : 'password'}
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                prefixIcon={<Lock className="h-5 w-5" />}
                suffixIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
                error={formError.password}
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-600">记住我</span>
                </label>
                <a href="/forgot-password" className="text-sm font-medium text-orange-500 hover:text-orange-600">
                  忘记密码？
                </a>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" loading={isLoading}>
                登录
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                还没有账号？
                <Link to="/register" className="ml-1 font-medium text-orange-500 hover:text-orange-600">
                  立即注册
                </Link>
              </p>
            </div>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-gray-50 px-4 text-gray-500">或使用其他方式登录</span>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c4.801 0 8.691-3.288 8.691-7.342 0-4.053-3.89-7.34-8.691-7.34z" fill="#07C160" />
                    <circle cx="6.57" cy="9.207" r="1.2" fill="#fff" />
                    <circle cx="10.887" cy="9.207" r="1.2" fill="#fff" />
                  </svg>
                  微信登录
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" fill="#1DA1F2" />
                  </svg>
                  QQ登录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
