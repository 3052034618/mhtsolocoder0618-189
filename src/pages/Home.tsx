import { useEffect, useState } from 'react'
import { Search, MapPin, Calendar, Users, ArrowRight, UserCheck, Home as HomeIcon, Handshake, MessageCircle, Star } from 'lucide-react'
import type { Listing, Post } from '@/types'
import { api } from '@/utils/api'
import { Button } from '@/components/Common/Button'
import { Container } from '@/components/Layout/Container'
import { ListingCard } from '@/components/Listing/ListingCard'
import { PostCard } from '@/components/Forum/PostCard'
import { CITIES } from '@/utils/constants'

const DESTINATION_IMAGES: Record<string, string> = {
  beijing: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Forbidden%20City%20landmark%20scenic%20photo%20sunny%20day&image_size=square_hd',
  shanghai: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20Bund%20skyline%20night%20view%20modern%20cityscape&image_size=square_hd',
  guangzhou: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Canton%20Tower%20Pearl%20River%20night%20scenery&image_size=square_hd',
  shenzhen: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shenzhen%20skyline%20modern%20city%20skyscrapers%20sunset&image_size=square_hd',
  hangzhou: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20traditional%20Chinese%20garden%20pagoda&image_size=square_hd',
  chengdu: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20giant%20panda%20eating%20bamboo%20cute&image_size=square_hd',
  xiamen: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiamen%20Gulangyu%20Island%20coastal%20scenery%20architecture&image_size=square_hd',
  sanya: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sanya%20tropical%20beach%20palm%20trees%20clear%20blue%20water&image_size=square_hd',
}

const STATS = [
  { label: '会员数', value: '12,580+' },
  { label: '房源数', value: '8,230+' },
  { label: '覆盖城市', value: '320+' },
]

const HOW_IT_WORKS = [
  {
    step: 1,
    icon: UserCheck,
    title: '完善资料认证',
    description: '完成实名认证，建立信任基础，让房东更放心接待你',
  },
  {
    step: 2,
    icon: HomeIcon,
    title: '发布房源',
    description: '分享你的闲置空间，展示特色，迎接来自世界各地的朋友',
  },
  {
    step: 3,
    icon: Handshake,
    title: '申请换宿',
    description: '浏览心仪房源，与房东沟通，开启免费换宿之旅',
  },
]

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([])
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [listingsData, postsData] = await Promise.all([
          api.get<Listing[]>('/listings', { limit: 6 }),
          api.get<Post[]>('/posts', { limit: 4 }),
        ])
        setListings(listingsData || [])
        setPosts(postsData || [])
      } catch (error) {
        console.error('Failed to fetch home data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (destination) params.set('city', destination)
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    if (guests) params.set('guests', String(guests))
    window.location.href = `/search?${params.toString()}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600">
        <div className="absolute inset-0 bg-black/20" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20travel%20landscape%20sunset%20mountains%20and%20lake%20scenic&image_size=landscape_16_9)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Container className="relative py-20 lg:py-28">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              以宿会友 免费换宿游天下
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 md:text-xl">
              加入互助住宿社区，与全球旅行者交换房源，体验不一样的旅行方式
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white p-4 shadow-2xl"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                >
                  <option value="">选择目的地</option>
                  {CITIES.slice(0, 8).map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} 人
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" size="lg" className="w-full md:w-auto md:px-12">
                <Search className="h-5 w-5" />
                搜索房源
              </Button>
            </div>
          </form>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center text-white">
                <div className="text-3xl font-bold md:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">热门目的地</h2>
              <p className="mt-2 text-gray-500">探索这些受欢迎的城市，开启你的换宿之旅</p>
            </div>
            <a
              href="/search"
              className="hidden items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600 md:flex"
            >
              查看全部
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="-mx-4 overflow-x-auto px-4 pb-4">
            <div className="flex gap-4">
              {CITIES.slice(0, 8).map((city) => (
                <a
                  key={city.id}
                  href={`/search?city=${city.id}`}
                  className="group relative flex-shrink-0 overflow-hidden rounded-2xl"
                  style={{ width: 200, height: 260 }}
                >
                  <img
                    src={DESTINATION_IMAGES[city.id]}
                    alt={city.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-xl font-bold">{city.name}</h3>
                    <p className="text-sm text-white/80">{city.province}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">精选住宿</h2>
              <p className="mt-2 text-gray-500">来自社区房东的优质房源推荐</p>
            </div>
            <a
              href="/search"
              className="hidden items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600 md:flex"
            >
              查看全部
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] rounded-xl bg-gray-200" />
                  <div className="mt-4 space-y-2">
                    <div className="h-4 w-3/4 rounded bg-gray-200" />
                    <div className="h-4 w-1/2 rounded bg-gray-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">如何使用</h2>
            <p className="mx-auto mt-2 max-w-2xl text-gray-500">
              三步开启你的互助住宿之旅，简单便捷
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-gray-200 bg-white p-8 text-center transition hover:shadow-lg"
              >
                <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-sm font-bold text-white">
                  {item.step}
                </div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
                  <item.icon className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">社区动态</h2>
              <p className="mt-2 text-gray-500">来自旅行者的真实分享</p>
            </div>
            <a
              href="/forum"
              className="hidden items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600 md:flex"
            >
              进入论坛
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse rounded-xl border border-gray-200 p-4">
                  <div className="aspect-video rounded-lg bg-gray-200" />
                  <div className="mt-4 space-y-2">
                    <div className="h-4 w-1/4 rounded bg-gray-200" />
                    <div className="h-5 w-3/4 rounded bg-gray-200" />
                    <div className="h-4 w-full rounded bg-gray-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-500">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">准备好开启换宿之旅了吗？</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            立即加入我们，与全球旅行者建立连接，体验不一样的住宿方式
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button variant="secondary" size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              立即注册
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              <MessageCircle className="h-5 w-5" />
              了解更多
            </Button>
          </div>
        </Container>
      </section>
    </div>
  )
}
