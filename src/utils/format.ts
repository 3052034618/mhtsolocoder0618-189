import { CITIES, CREDIT_SCORE_RULES, LISTING_TYPES, AMENITIES } from './constants'
import type { ListingType } from '../types'

export function formatDate(date: string | Date, format: 'full' | 'date' | 'time' | 'relative' = 'date'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return ''

  if (format === 'relative') {
    return getRelativeTime(d)
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')

  switch (format) {
    case 'full':
      return `${year}-${month}-${day} ${hours}:${minutes}`
    case 'time':
      return `${hours}:${minutes}`
    case 'date':
    default:
      return `${year}-${month}-${day}`
  }
}

function getRelativeTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)

  if (seconds < 60) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  if (weeks < 5) return `${weeks}周前`
  if (months < 12) return `${months}个月前`
  return `${years}年前`
}

export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const startStr = formatDate(start, 'date')
  const endStr = formatDate(end, 'date')
  return `${startStr} 至 ${endStr}`
}

export function getNights(startDate: string, endDate: string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diff = end.getTime() - start.getTime()
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function formatStarRating(rating: number): { full: number; half: boolean; empty: number } {
  const clamped = Math.max(0, Math.min(5, rating))
  const full = Math.floor(clamped)
  const half = clamped - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return { full, half, empty }
}

export function formatRatingDisplay(rating: number): string {
  if (rating === 0) return '暂无评分'
  return rating.toFixed(1)
}

export function getCreditLevel(score: number): { name: string; color: string; bgColor: string } {
  const level = CREDIT_SCORE_RULES.LEVELS.find(
    (l) => score >= l.min && score < l.max,
  )
  return level || CREDIT_SCORE_RULES.LEVELS[0]
}

export function getCreditProgress(score: number): number {
  return Math.min(100, Math.max(0, (score / CREDIT_SCORE_RULES.MAX_SCORE) * 100))
}

export function getCityById(cityId: string): { id: string; name: string; province: string } | undefined {
  return CITIES.find((c) => c.id === cityId)
}

export function getCityName(cityId: string): string {
  return getCityById(cityId)?.name || cityId
}

export function getCityList(): { id: string; name: string; province: string }[] {
  return [...CITIES]
}

export function getListingTypeInfo(type: ListingType): { id: ListingType; name: string; description: string } | undefined {
  return LISTING_TYPES.find((t) => t.id === type)
}

export function getListingTypeName(type: ListingType): string {
  return getListingTypeInfo(type)?.name || type
}

export function getAmenityById(amenityId: string): { id: string; name: string; icon: string } | undefined {
  return AMENITIES.find((a) => a.id === amenityId)
}

export function getAmenityName(amenityId: string): string {
  return getAmenityById(amenityId)?.name || amenityId
}

export function getAmenityList(): { id: string; name: string; icon: string }[] {
  return [...AMENITIES]
}

export function formatPhone(phone: string): string {
  if (!phone || phone.length < 11) return phone
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}

export function formatPoints(points: number): string {
  if (points >= 10000) {
    return `${(points / 10000).toFixed(1)}万`
  }
  return points.toString()
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

export function formatNumber(num: number): string {
  if (num >= 10000) {
    return `${(num / 10000).toFixed(1)}w`
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`
  }
  return num.toString()
}
