import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  X,
  Home,
  Check,
  MapPin,
  Image as ImageIcon,
  Star,
  Settings,
} from 'lucide-react'
import type { ListingType, ListingRules, DateRange } from '@/types'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { Tag } from '@/components/Common/Tag'
import { LISTING_TYPES, AMENITIES, CITIES } from '@/utils/constants'
import { cn } from '@/lib/utils'

interface FormData {
  type: ListingType
  city: string
  address: string
  title: string
  description: string
  maxGuests: number
  bedrooms: number
  beds: number
  bathrooms: number
  amenities: string[]
  images: string[]
  coverImage: string
  availableStart: string
  availableEnd: string
  minNights: number
  maxNights: number
  checkInTime: string
  checkOutTime: string
  petsAllowed: boolean
  smokingAllowed: boolean
  additionalRules: string
}

const STEPS = [
  { id: 1, label: '基本信息', icon: Home },
  { id: 2, label: '空间配置', icon: Settings },
  { id: 3, label: '图片上传', icon: ImageIcon },
  { id: 4, label: '规则设置', icon: Star },
]

const SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop',
]

export default function CreateListing() {
  const [currentStep, setCurrentStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    type: 'apartment',
    city: '',
    address: '',
    title: '',
    description: '',
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    amenities: [],
    images: [],
    coverImage: '',
    availableStart: '',
    availableEnd: '',
    minNights: 1,
    maxNights: 30,
    checkInTime: '14:00',
    checkOutTime: '12:00',
    petsAllowed: false,
    smokingAllowed: false,
    additionalRules: '',
  })

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleAmenity = (amenityId: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((a) => a !== amenityId)
        : [...prev.amenities, amenityId],
    }))
  }

  const handleImageUpload = () => {
    const randomImages = SAMPLE_IMAGES.filter(
      (img) => !formData.images.includes(img),
    ).slice(0, 2)
    if (randomImages.length > 0) {
      const newImages = [...formData.images, ...randomImages]
      setFormData((prev) => ({
        ...prev,
        images: newImages,
        coverImage: prev.coverImage || newImages[0],
      }))
    }
  }

  const removeImage = (image: string) => {
    setFormData((prev) => {
      const newImages = prev.images.filter((img) => img !== image)
      return {
        ...prev,
        images: newImages,
        coverImage: prev.coverImage === image ? newImages[0] || '' : prev.coverImage,
      }
    })
  }

  const setCoverImage = (image: string) => {
    setFormData((prev) => ({ ...prev, coverImage: image }))
  }

  const handleSubmit = () => {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      alert('房源发布成功！')
    }, 1500)
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.city && formData.address && formData.title && formData.description
      case 2:
        return formData.maxGuests > 0 && formData.bedrooms > 0 && formData.beds > 0 && formData.bathrooms > 0
      case 3:
        return formData.images.length >= 1
      case 4:
        return formData.minNights > 0 && formData.maxNights >= formData.minNights
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">发布新住宿</h1>
        <p className="mb-8 text-sm text-gray-500">分享你的空间，结识世界各地的朋友</p>

        <div className="mb-8">
          <div className="flex items-center">
            {STEPS.map((step, index) => {
              const IconComponent = step.icon
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id
              return (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-full border-2 transition',
                        isActive
                          ? 'border-orange-500 bg-orange-500 text-white'
                          : isCompleted
                          ? 'border-green-500 bg-green-500 text-white'
                          : 'border-gray-300 bg-white text-gray-400',
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <IconComponent className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={cn(
                        'mt-2 text-xs font-medium',
                        isActive ? 'text-orange-600' : isCompleted ? 'text-green-600' : 'text-gray-500',
                      )}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < STEPS.length - 1 && (
                    <div
                      className={cn(
                        'mx-4 h-0.5 flex-1',
                        currentStep > step.id ? 'bg-green-500' : 'bg-gray-200',
                      )}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {currentStep === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-gray-900">基本信息</h2>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">房源类型</label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {LISTING_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => updateField('type', type.id)}
                      className={cn(
                        'flex items-start gap-3 rounded-lg border p-4 text-left transition',
                        formData.type === type.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 bg-white hover:border-gray-300',
                      )}
                    >
                      <div
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                          formData.type === type.id ? 'border-orange-500' : 'border-gray-300',
                        )}
                      >
                        {formData.type === type.id && (
                          <div className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{type.name}</div>
                        <div className="mt-0.5 text-sm text-gray-500">{type.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">城市</label>
                  <select
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  >
                    <option value="">选择城市</option>
                    {CITIES.map((city) => (
                      <option key={city.id} value={city.name}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">详细地址</label>
                  <Input
                    placeholder="如：北京市朝阳区xx路xx号"
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    prefixIcon={<MapPin className="h-4 w-4" />}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">房源标题</label>
                <Input
                  placeholder="起一个吸引人的标题，比如：上海外滩景观公寓"
                  value={formData.title}
                  onChange={(e) => updateField('title', e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">房源描述</label>
                <textarea
                  rows={5}
                  placeholder="详细描述你的房源、周边环境、交通等信息..."
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-gray-900">空间配置</h2>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: '可住人数', field: 'maxGuests' as const, min: 1 },
                  { label: '卧室数', field: 'bedrooms' as const, min: 0 },
                  { label: '床位数', field: 'beds' as const, min: 1 },
                  { label: '卫生间数', field: 'bathrooms' as const, min: 0 },
                ].map((item) => (
                  <div key={item.field}>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">{item.label}</label>
                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button
                        type="button"
                        onClick={() =>
                          updateField(item.field, Math.max(item.min, formData[item.field] - 1))
                        }
                        className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-gray-700"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-medium text-gray-900">
                        {formData[item.field]}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateField(item.field, formData[item.field] + 1)}
                        className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-gray-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">设施</label>
                <div className="flex flex-wrap gap-2">
                  {AMENITIES.map((amenity) => (
                    <Tag
                      key={amenity.id}
                      variant={formData.amenities.includes(amenity.id) ? 'primary' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleAmenity(amenity.id)}
                    >
                      {formData.amenities.includes(amenity.id) && (
                        <Check className="mr-1 h-3 w-3" />
                      )}
                      {amenity.name}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-gray-900">图片上传</h2>
              <p className="text-sm text-gray-500">
                上传高质量的房源图片，第一张将作为封面图。建议至少上传 3 张图片。
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {formData.images.map((image, index) => (
                  <div key={image} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-gray-200">
                    <img src={image} alt={`房源图片 ${index + 1}`} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                      <div className="flex gap-2">
                        {formData.coverImage !== image && (
                          <button
                            type="button"
                            onClick={() => setCoverImage(image)}
                            className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                          >
                            <Star className="h-3 w-3" />
                            设为封面
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(image)}
                          className="flex items-center gap-1 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                          删除
                        </button>
                      </div>
                    </div>
                    {formData.coverImage === image && (
                      <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-medium text-white">
                        <Star className="h-3 w-3" />
                        封面
                      </div>
                    )}
                  </div>
                ))}

                {formData.images.length < 10 && (
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500"
                  >
                    <Upload className="h-8 w-8" />
                    <span className="mt-2 text-sm">点击上传图片</span>
                  </button>
                )}
              </div>

              {formData.images.length > 0 && (
                <div className="text-sm text-gray-500">
                  已上传 {formData.images.length} / 10 张图片
                </div>
              )}
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-gray-900">规则设置</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">可用开始日期</label>
                  <Input
                    type="date"
                    value={formData.availableStart}
                    onChange={(e) => updateField('availableStart', e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">可用结束日期</label>
                  <Input
                    type="date"
                    value={formData.availableEnd}
                    onChange={(e) => updateField('availableEnd', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '最少入住天数', field: 'minNights' as const, min: 1 },
                  { label: '最多入住天数', field: 'maxNights' as const, min: 1 },
                ].map((item) => (
                  <div key={item.field}>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">{item.label}</label>
                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button
                        type="button"
                        onClick={() =>
                          updateField(item.field, Math.max(item.min, formData[item.field] - 1))
                        }
                        className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-gray-700"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-medium text-gray-900">
                        {formData[item.field]} 晚
                      </span>
                      <button
                        type="button"
                        onClick={() => updateField(item.field, formData[item.field] + 1)}
                        className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-gray-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">入住时间</label>
                  <Input
                    type="time"
                    value={formData.checkInTime}
                    onChange={(e) => updateField('checkInTime', e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">退房时间</label>
                  <Input
                    type="time"
                    value={formData.checkOutTime}
                    onChange={(e) => updateField('checkOutTime', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">允许选项</label>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={formData.petsAllowed}
                      onChange={(e) => updateField('petsAllowed', e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">允许携带宠物</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={formData.smokingAllowed}
                      onChange={(e) => updateField('smokingAllowed', e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">允许吸烟</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">附加规则</label>
                <textarea
                  rows={3}
                  placeholder="如有其他入住规则请在此说明..."
                  value={formData.additionalRules}
                  onChange={(e) => updateField('additionalRules', e.target.value)}
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
            <Button
              variant="ghost"
              disabled={currentStep === 1}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
              onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
            >
              上一步
            </Button>

            {currentStep < 4 ? (
              <Button
                disabled={!canProceed()}
                rightIcon={<ChevronRight className="h-4 w-4" />}
                onClick={() => setCurrentStep((s) => Math.min(4, s + 1))}
              >
                下一步
              </Button>
            ) : (
              <Button loading={submitting} onClick={handleSubmit}>
                提交发布
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
