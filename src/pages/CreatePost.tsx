import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ImagePlus, X, FileText, Tag } from 'lucide-react'
import { Button } from '@/components/Common/Button'
import { Input } from '@/components/Common/Input'
import { Container } from '@/components/Layout/Container'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'travel', name: '旅行攻略' },
  { id: 'food', name: '美食推荐' },
  { id: 'photo', name: '摄影技巧' },
  { id: 'host', name: '房东分享' },
  { id: 'beginner', name: '新手入门' },
]

export default function CreatePost() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [content, setContent] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)

  const handleAddImage = () => {
    const mockImage = `https://picsum.photos/600/400?random=${Date.now()}`
    setImages([...images, mockImage])
  }

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSelectCategory = (catId: string, catName: string) => {
    setCategory(catId)
    setShowCategoryDropdown(false)
  }

  const handleSubmit = () => {
    if (!title.trim() || !category || !content.trim()) {
      alert('请填写完整的帖子信息')
      return
    }
    alert('帖子发布成功！')
    navigate('/forum')
  }

  const handleSaveDraft = () => {
    alert('草稿已保存！')
    navigate('/forum')
  }

  const getCategoryName = () => {
    return categories.find((c) => c.id === category)?.name || ''
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container>
        <Link
          to="/forum"
          className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ChevronLeft className="h-4 w-4" />
          返回论坛
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">发布新帖子</h1>
          <p className="mt-1 text-sm text-gray-500">分享你的旅行故事和住宿经验</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <FileText className="mr-1 inline h-4 w-4" />
                帖子标题
              </label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="请输入一个吸引人的标题..."
                maxLength={100}
                className="text-base"
              />
              <p className="mt-1 text-right text-xs text-gray-400">
                {title.length}/100
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <Tag className="mr-1 inline h-4 w-4" />
                选择分类
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition focus:outline-none focus:ring-2 focus:ring-orange-500/20',
                    category
                      ? 'border-gray-300 bg-white text-gray-900'
                      : 'border-gray-300 bg-gray-50 text-gray-400',
                  )}
                >
                  <span>{category ? getCategoryName() : '请选择帖子分类'}</span>
                  <svg
                    className={cn(
                      'h-4 w-4 text-gray-400 transition-transform',
                      showCategoryDropdown && 'rotate-180',
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showCategoryDropdown && (
                  <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id, cat.name)}
                        className={cn(
                          'flex w-full items-center gap-2 px-4 py-3 text-left text-sm transition',
                          category === cat.id
                            ? 'bg-orange-50 text-orange-600'
                            : 'text-gray-700 hover:bg-gray-50',
                        )}
                      >
                        <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-600">
                          {cat.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                正文内容
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="在这里分享你的故事、经验或攻略..."
                rows={12}
                className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
              <p className="mt-1 text-right text-xs text-gray-400">
                {content.length} 字
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <ImagePlus className="mr-1 inline h-4 w-4" />
                上传图片
                <span className="ml-1 text-xs font-normal text-gray-400">
                  (最多9张)
                </span>
              </label>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-100"
                  >
                    <img
                      src={img}
                      alt={`图片 ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                {images.length < 9 && (
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500"
                  >
                    <ImagePlus className="h-8 w-8" />
                    <span className="text-xs">添加图片</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={handleSaveDraft}>
              存草稿
            </Button>
            <Button onClick={handleSubmit}>发布帖子</Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
