import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ShieldCheck,
  Shield,
  MapPin,
  Upload,
  Camera,
  User,
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  Home,
  Gift,
  Star,
  Crown,
} from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { api } from '@/utils/api'
import type { VerifyStatus } from '@/types'
import { Container } from '@/components/Layout/Container'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { Badge } from '@/components/Common/Badge'

interface UploadAreaProps {
  label: string
  image: string
  onChange: (image: string) => void
  hint?: string
}

function UploadArea({ label, image, onChange, hint }: UploadAreaProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        onChange(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 text-center transition hover:border-orange-400 hover:bg-orange-50/50">
      {image ? (
        <div className="relative w-full">
          <img src={image} alt={label} className="mx-auto max-h-40 rounded-lg object-contain" />
          <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-600">
            <Camera className="h-4 w-4" />
            重新上传
          </div>
        </div>
      ) : (
        <>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
            <Upload className="h-6 w-6 text-orange-500" />
          </div>
          <div className="mt-3 text-sm font-medium text-gray-700">{label}</div>
          {hint && <div className="mt-1 text-xs text-gray-500">{hint}</div>}
        </>
      )}
      <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
    </label>
  )
}

function StatusBadge({ status }: { status: VerifyStatus | 'unverified' }) {
  const config = {
    approved: { label: '已通过', variant: 'success' as const, icon: CheckCircle2 },
    pending: { label: '审核中', variant: 'warning' as const, icon: Clock },
    rejected: { label: '未通过', variant: 'danger' as const, icon: XCircle },
    unverified: { label: '未认证', variant: 'default' as const, icon: Shield },
  }
  const { label, variant, icon: Icon } = config[status]
  return (
    <Badge variant={variant}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  )
}

export default function VerifyCenter() {
  const navigate = useNavigate()
  const { user, setUser, fetchCurrentUser } = useAuthStore()
  const [idFrontImage, setIdFrontImage] = useState('')
  const [idBackImage, setIdBackImage] = useState('')
  const [realName, setRealName] = useState('')
  const [idCard, setIdCard] = useState('')
  const [addressImage, setAddressImage] = useState('')
  const [address, setAddress] = useState('')
  const [idStatus, setIdStatus] = useState<VerifyStatus | 'unverified'>('unverified')
  const [addressStatus, setAddressStatus] = useState<VerifyStatus | 'unverified'>('unverified')
  const [idSubmitting, setIdSubmitting] = useState(false)
  const [addressSubmitting, setAddressSubmitting] = useState(false)

  useEffect(() => {
    fetchCurrentUser()
  }, [fetchCurrentUser])

  useEffect(() => {
    if (user) {
      setIdStatus(user.idCardVerified ? 'approved' : 'unverified')
      setAddressStatus(user.addressVerified ? 'approved' : 'unverified')
      setRealName(user.realName || '')
    }
  }, [user])

  const handleIdSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!realName || !idCard || !idFrontImage || !idBackImage) return
    setIdSubmitting(true)
    try {
      await api.post('/verify/id-card', {
        realName,
        idCard,
        idFrontImage,
        idBackImage,
      })
      setIdStatus('pending')
    } catch (error) {
      console.error('Failed to submit id verification:', error)
    } finally {
      setIdSubmitting(false)
    }
  }

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!address || !addressImage) return
    setAddressSubmitting(true)
    try {
      await api.post('/verify/address', {
        address,
        addressImage,
      })
      setAddressStatus('pending')
    } catch (error) {
      console.error('Failed to submit address verification:', error)
    } finally {
      setAddressSubmitting(false)
    }
  }

  const handleFaceRecognition = () => {
    alert('人脸识别功能演示')
  }

  const benefits = [
    { icon: Home, title: '发布房源', desc: '完成身份认证可发布房源' },
    { icon: Gift, title: '积分奖励', desc: '完成认证获得积分奖励' },
    { icon: Star, title: '信任标识', desc: '获得认证徽章，增加信任' },
    { icon: Crown, title: '优先服务', desc: '享受客服优先响应' },
  ]

  const allVerified = idStatus === 'approved' && addressStatus === 'approved'

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <Container>
          <div className="flex h-16 items-center">
            <Link
              to="/profile"
              className="flex items-center gap-2 text-gray-600 transition hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">返回个人中心</span>
            </Link>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="rounded-2xl bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 p-6 text-white shadow-lg">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-bold">实名认证中心</h1>
              <p className="mt-2 text-white/80">
                完成实名认证，享受更多平台权益，建立信任基础
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold">
                  {[idStatus, addressStatus].filter((s) => s === 'approved').length}/2
                </div>
                <div className="text-sm text-white/80">已完成认证</div>
              </div>
              <div className="h-12 w-px bg-white/30" />
              <StatusBadge status={allVerified ? 'approved' : idStatus === 'pending' || addressStatus === 'pending' ? 'pending' : 'unverified'} />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <form
              onSubmit={handleIdSubmit}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                    <ShieldCheck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">身份证认证</h2>
                    <p className="text-sm text-gray-500">上传身份证信息进行实名认证</p>
                  </div>
                </div>
                <StatusBadge status={idStatus} />
              </div>

              {idStatus !== 'approved' && (
                <div className="mt-6 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <UploadArea
                      label="上传身份证人像面"
                      image={idFrontImage}
                      onChange={setIdFrontImage}
                      hint="请确保信息清晰可见"
                    />
                    <UploadArea
                      label="上传身份证国徽面"
                      image={idBackImage}
                      onChange={setIdBackImage}
                      hint="请确保信息清晰可见"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Input
                      label="真实姓名"
                      type="text"
                      placeholder="请输入身份证上的真实姓名"
                      value={realName}
                      onChange={(e) => setRealName(e.target.value)}
                      prefixIcon={<User className="h-5 w-5" />}
                    />
                    <Input
                      label="身份证号"
                      type="text"
                      placeholder="请输入18位身份证号"
                      value={idCard}
                      onChange={(e) => setIdCard(e.target.value)}
                      prefixIcon={<CreditCard className="h-5 w-5" />}
                      maxLength={18}
                    />
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                        <Camera className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">人脸识别</h3>
                        <p className="mt-1 text-xs text-gray-500">
                          请保持面部在取景框内，光线充足，按照提示完成动作验证
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleFaceRecognition}
                      >
                        <Camera className="h-4 w-4" />
                        开始验证
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full" loading={idSubmitting}>
                    提交审核
                  </Button>
                </div>
              )}

              {idStatus === 'approved' && (
                <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
                  <h3 className="mt-3 text-lg font-semibold text-green-800">身份认证已通过</h3>
                  <p className="mt-1 text-sm text-green-600">您的身份证信息已成功验证</p>
                </div>
              )}

              {idStatus === 'pending' && (
                <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-center">
                  <Clock className="mx-auto h-12 w-12 text-yellow-500" />
                  <h3 className="mt-3 text-lg font-semibold text-yellow-800">审核中</h3>
                  <p className="mt-1 text-sm text-yellow-600">我们正在审核您的资料，通常1-3个工作日完成</p>
                </div>
              )}
            </form>

            <form
              onSubmit={handleAddressSubmit}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">地址核验</h2>
                    <p className="text-sm text-gray-500">上传房产证或租赁合同进行地址认证</p>
                  </div>
                </div>
                <StatusBadge status={addressStatus} />
              </div>

              {addressStatus !== 'approved' && (
                <div className="mt-6 space-y-5">
                  <UploadArea
                    label="上传房产证或租赁合同"
                    image={addressImage}
                    onChange={setAddressImage}
                    hint="支持房产证、租赁合同等地址证明文件"
                  />

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">详细地址</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="请输入详细地址（省市区街道门牌号）"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      />
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full" loading={addressSubmitting}>
                    提交审核
                  </Button>
                </div>
              )}

              {addressStatus === 'approved' && (
                <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
                  <h3 className="mt-3 text-lg font-semibold text-green-800">地址认证已通过</h3>
                  <p className="mt-1 text-sm text-green-600">您的地址信息已成功验证</p>
                </div>
              )}

              {addressStatus === 'pending' && (
                <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-center">
                  <Clock className="mx-auto h-12 w-12 text-yellow-500" />
                  <h3 className="mt-3 text-lg font-semibold text-yellow-800">审核中</h3>
                  <p className="mt-1 text-sm text-yellow-600">我们正在审核您的资料，通常1-3个工作日完成</p>
                </div>
              )}
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">认证权益</h3>
              <p className="mt-1 text-sm text-gray-500">完成所有认证后即可享受以下权益</p>
              <div className="mt-5 space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        allVerified ? 'bg-orange-50' : 'bg-gray-100'
                      }`}
                    >
                      <benefit.icon
                        className={`h-5 w-5 ${allVerified ? 'text-orange-500' : 'text-gray-400'}`}
                      />
                    </div>
                    <div>
                      <div
                        className={`text-sm font-medium ${
                          allVerified ? 'text-gray-900' : 'text-gray-500'
                        }`}
                      >
                        {benefit.title}
                      </div>
                      <div className="text-xs text-gray-500">{benefit.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">温馨提示</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>请确保上传的证件照片清晰、完整、无遮挡</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>所有信息将严格保密，仅用于身份核验</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>审核通常在1-3个工作日内完成</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>如审核未通过，请按提示修改后重新提交</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>如有疑问，请联系客服 400-888-8888</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
