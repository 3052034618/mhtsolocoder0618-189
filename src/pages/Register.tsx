import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Phone, Lock, Eye, EyeOff, ShieldCheck, Globe, Users, Home, Shield, CheckCircle } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'

export default function Register() {
  const navigate = useNavigate()
  const { register, isLoading, error, user, clearError } = useAuthStore()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [formError, setFormError] = useState<{
    phone?: string
    code?: string
    password?: string
    confirmPassword?: string
    agreed?: string
  }>({})

  useEffect(() => {
    if (user) {
      navigate('/')
    }
    return () => clearError()
  }, [user, navigate, clearError])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSendCode = () => {
    if (!phone.trim()) {
      setFormError((prev) => ({ ...prev, phone: '请输入手机号' }))
      return
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      setFormError((prev) => ({ ...prev, phone: '请输入有效的手机号' }))
      return
    }
    setFormError((prev) => ({ ...prev, phone: undefined }))
    setCountdown(60)
  }

  const validateForm = () => {
    const errors: typeof formError = {}
    if (!phone.trim()) {
      errors.phone = '请输入手机号'
    } else if (!/^1[3-9]\d{9}$/.test(phone)) {
      errors.phone = '请输入有效的手机号'
    }
    if (!code.trim()) {
      errors.code = '请输入验证码'
    } else if (code.length !== 6) {
      errors.code = '验证码为6位数字'
    }
    if (!password) {
      errors.password = '请输入密码'
    } else if (password.length < 6) {
      errors.password = '密码至少6位'
    } else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(password)) {
      errors.password = '密码需包含字母和数字'
    }
    if (!confirmPassword) {
      errors.confirmPassword = '请确认密码'
    } else if (password !== confirmPassword) {
      errors.confirmPassword = '两次密码输入不一致'
    }
    if (!agreed) {
      errors.agreed = '请阅读并同意用户协议'
    }
    setFormError(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      await register({ phone, password })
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
                'url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20travelers%20meeting%20new%20friends%20couchsurfing%20community&image_size=portrait_4_3)',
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
                加入我们<br />开启换宿之旅
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/80">
                注册成为会员，与全球旅行者建立连接，体验不一样的住宿方式
              </p>
              <div className="mt-10 space-y-4">
                {features.map((feature) => (
                  <div key={feature.title} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-300" />
                    <span>{feature.title}：{feature.desc}</span>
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
              <h1 className="text-3xl font-bold text-gray-900">创建账号</h1>
              <p className="mt-2 text-gray-500">注册账号，开启你的换宿之旅</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <Input
                  label="手机号"
                  type="tel"
                  placeholder="请输入手机号"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  prefixIcon={<Phone className="h-5 w-5" />}
                  error={formError.phone}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">验证码</label>
                <div className="flex gap-3">
                  <Input
                    type="text"
                    placeholder="请输入6位验证码"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    maxLength={6}
                    className="flex-1"
                    error={formError.code}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSendCode}
                    disabled={countdown > 0}
                    className="whitespace-nowrap"
                  >
                    {countdown > 0 ? `${countdown}s` : '发送验证码'}
                  </Button>
                </div>
              </div>

              <Input
                label="密码"
                type={showPassword ? 'text' : 'password'}
                placeholder="请设置密码（至少6位，包含字母和数字）"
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

              <Input
                label="确认密码"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="请再次输入密码"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                prefixIcon={<Lock className="h-5 w-5" />}
                suffixIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
                error={formError.confirmPassword}
              />

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-600">
                    我已阅读并同意
                    <a href="/terms" className="mx-1 text-orange-500 hover:text-orange-600">《用户协议》</a>
                    和
                    <a href="/privacy" className="mx-1 text-orange-500 hover:text-orange-600">《隐私政策》</a>
                  </span>
                </label>
                {formError.agreed && (
                  <p className="mt-1 text-xs text-red-500">{formError.agreed}</p>
                )}
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" loading={isLoading}>
                <ShieldCheck className="h-5 w-5" />
                注册
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                已有账号？
                <Link to="/login" className="ml-1 font-medium text-orange-500 hover:text-orange-600">
                  立即登录
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
