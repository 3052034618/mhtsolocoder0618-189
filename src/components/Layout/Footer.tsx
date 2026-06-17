import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Container } from './Container'

export function Footer() {
  const quickLinks = [
    { label: '首页', href: '/' },
    { label: '搜索房源', href: '/search' },
    { label: '论坛', href: '/forum' },
    { label: '发布房源', href: '/publish' },
  ]

  const helpLinks = [
    { label: '帮助中心', href: '/help' },
    { label: '用户协议', href: '/terms' },
    { label: '隐私政策', href: '/privacy' },
    { label: '关于我们', href: '/about' },
  ]

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <Container>
        <div className="grid gap-8 py-12 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-pink-500">
                <span className="text-lg font-bold text-white">住</span>
              </div>
              <span className="text-xl font-bold text-gray-900">互助住宿</span>
            </Link>
            <p className="mt-4 text-sm text-gray-600">
              互助住宿平台，让旅行者和房东互相帮助，以更经济、更有温度的方式体验旅行。
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">快速链接</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-600 transition hover:text-orange-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">帮助支持</h3>
            <ul className="mt-4 space-y-3">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-600 transition hover:text-orange-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">联系我们</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4 text-gray-400" />
                support@huzhuzhusu.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="h-4 w-4 text-gray-400" />
                400-888-8888
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-600">
                <MapPin className="mt-0.5 h-4 w-4 text-gray-400" />
                北京市朝阳区建国路88号
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
            <p>© {new Date().getFullYear()} 互助住宿. 保留所有权利.</p>
            <p>京ICP备12345678号</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
