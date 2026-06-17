import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  User as UserIcon,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Cigarette,
  PawPrint,
  Sun,
  UtensilsCrossed,
  Check,
} from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { api } from '@/utils/api'
import type { User } from '@/types'
import { Container } from '@/components/Layout/Container'
import { Avatar } from '@/components/User/Avatar'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { CITIES } from '@/utils/constants'

type Gender = 'male' | 'female' | 'other' | ''

interface Habits {
  smoking: boolean
  pets: boolean
  sleepSchedule: string
  dietPreference: string
}

export default function EditProfile() {
  const navigate = useNavigate()
  const { user, setUser, fetchCurrentUser } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [avatar, setAvatar] = useState('')
  const [nickname, setNickname] = useState('')
  const [gender, setGender] = useState<Gender>('')
  const [birthday, setBirthday] = useState('')
  const [city, setCity] = useState('')
  const [bio, setBio] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [habits, setHabits] = useState<Habits>({
    smoking: false,
    pets: false,
    sleepSchedule: '',
    dietPreference: '',
  })

  useEffect(() => {
    if (user) {
      setAvatar(user.avatar || '')
      setNickname(user.nickname || '')
      setBirthday('')
      setCity('')
      setBio(user.bio || '')
      setPhone(user.phone || '')
      setEmail('')
    }
  }, [user])

  useEffect(() => {
    fetchCurrentUser()
  }, [fetchCurrentUser])

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setAvatar(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const updatedUser = await api.put<User>('/users/me', {
        nickname,
        bio,
        gender,
        birthday,
        city,
        email,
        habits,
      })
      if (updatedUser) {
        setUser(updatedUser)
        navigate('/profile')
      }
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const genders: { value: Gender; label: string }[] = [
    { value: 'male', label: '男' },
    { value: 'female', label: '女' },
    { value: 'other', label: '其他' },
  ]

  const sleepSchedules = [
    { value: 'early', label: '早睡早起' },
    { value: 'normal', label: '作息规律' },
    { value: 'night', label: '夜猫子' },
  ]

  const dietPreferences = [
    { value: 'any', label: '无特殊要求' },
    { value: 'vegetarian', label: '素食主义' },
    { value: 'halal', label: '清真食品' },
    { value: 'no_spicy', label: '不吃辣' },
  ]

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
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">基本资料</h2>
            <div className="mt-6 space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar src={avatar} name={nickname} size="xl" />
                  <label className="absolute -bottom-1 -right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md transition hover:opacity-90">
                    <Camera className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">上传头像</h3>
                  <p className="mt-1 text-sm text-gray-500">支持 JPG、PNG 格式，文件大小不超过 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input
                  label="昵称"
                  type="text"
                  placeholder="请输入昵称"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  prefixIcon={<UserIcon className="h-5 w-5" />}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">性别</label>
                  <div className="flex gap-3">
                    {genders.map((g) => (
                      <button
                        key={g.value}
                        type="button"
                        onClick={() => setGender(g.value)}
                        className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                          gender === g.value
                            ? 'border-orange-500 bg-orange-50 text-orange-600'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  label="生日"
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  prefixIcon={<Calendar className="h-5 w-5" />}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">所在城市</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    >
                      <option value="">请选择城市</option>
                      {CITIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">个人简介</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="介绍一下自己，让房东/房客更了解你..."
                  rows={4}
                  className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">联系方式</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input
                label="手机号"
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                prefixIcon={<Phone className="h-5 w-5" />}
                disabled
              />
              <Input
                label="邮箱"
                type="email"
                placeholder="请输入邮箱"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                prefixIcon={<Mail className="h-5 w-5" />}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">生活习惯</h2>
            <p className="mt-1 text-sm text-gray-500">填写你的生活习惯，帮助更好地匹配</p>
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">是否吸烟</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setHabits({ ...habits, smoking: false })}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        !habits.smoking
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {!habits.smoking && <Check className="h-4 w-4" />}
                      不吸烟
                    </button>
                    <button
                      type="button"
                      onClick={() => setHabits({ ...habits, smoking: true })}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        habits.smoking
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Cigarette className="h-4 w-4" />
                      {habits.smoking && <Check className="h-4 w-4" />}
                      吸烟
                    </button>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">是否养宠物</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setHabits({ ...habits, pets: false })}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        !habits.pets
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {!habits.pets && <Check className="h-4 w-4" />}
                      不养
                    </button>
                    <button
                      type="button"
                      onClick={() => setHabits({ ...habits, pets: true })}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        habits.pets
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <PawPrint className="h-4 w-4" />
                      {habits.pets && <Check className="h-4 w-4" />}
                      养宠物
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  <Sun className="mr-1 inline h-4 w-4" />
                  作息时间
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {sleepSchedules.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setHabits({ ...habits, sleepSchedule: s.value })}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        habits.sleepSchedule === s.value
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  <UtensilsCrossed className="mr-1 inline h-4 w-4" />
                  饮食偏好
                </label>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {dietPreferences.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setHabits({ ...habits, dietPreference: d.value })}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                        habits.dietPreference === d.value
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/profile')}
            >
              取消
            </Button>
            <Button type="submit" size="lg" loading={loading}>
              保存修改
            </Button>
          </div>
        </form>
      </Container>
    </div>
  )
}
