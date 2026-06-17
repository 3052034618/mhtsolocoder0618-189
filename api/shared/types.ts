export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface User {
  id: string
  phone: string
  password: string
  nickname: string
  avatar: string
  bio?: string
  realName?: string
  idCard?: string
  idCardVerified: boolean
  addressVerified: boolean
  creditScore: number
  points: number
  totalHostings: number
  totalStays: number
  reviewRating: number
  reviewCount: number
  createdAt: string
}

export type ListingType = 'apartment' | 'house' | 'room' | 'couch'

export interface ListingRules {
  checkInTime: string
  checkOutTime: string
  petsAllowed: boolean
  smokingAllowed: boolean
  additionalRules?: string
}

export interface DateRange {
  start: string
  end: string
}

export type ListingStatus = 'draft' | 'published' | 'paused'

export interface Listing {
  id: string
  hostId: string
  host?: User
  title: string
  description: string
  type: ListingType
  city: string
  address: string
  latitude: number
  longitude: number
  maxGuests: number
  bedrooms: number
  beds: number
  bathrooms: number
  images: string[]
  coverImage: string
  amenities: string[]
  rules: ListingRules
  availableDates: DateRange[]
  blockedDates: string[]
  minNights: number
  maxNights: number
  rating: number
  reviewCount: number
  status: ListingStatus
  createdAt: string
}

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'completed'
  | 'cancelled'
  | 'no_show'

export interface Booking {
  id: string
  listingId: string
  listing?: Listing
  guestId: string
  guest?: User
  hostId: string
  checkIn: string
  checkOut: string
  guests: number
  message: string
  status: BookingStatus
  rejectReason?: string
  createdAt: string
}

export type MessageType = 'text' | 'image' | 'booking_card'

export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  type: MessageType
  read: boolean
  createdAt: string
}

export interface Conversation {
  id: string
  participantIds: string[]
  participants?: User[]
  lastMessage?: Message
  unreadCount: number
  bookingId?: string
  updatedAt: string
}

export interface Review {
  id: string
  bookingId: string
  fromUserId: string
  fromUser?: User
  toUserId: string
  listingId?: string
  rating: number
  cleanliness?: number
  accuracy?: number
  communication?: number
  location?: number
  comment: string
  images: string[]
  reply?: string
  createdAt: string
}

export interface CreditBreakdown {
  category: string
  score: number
  description: string
}

export interface CreditHistoryItem {
  date: string
  change: number
  reason: string
}

export interface CreditDetail {
  currentScore: number
  maxScore: number
  breakdown: CreditBreakdown[]
  history: CreditHistoryItem[]
}

export interface Comment {
  id: string
  postId: string
  authorId: string
  author?: User
  content: string
  parentCommentId?: string
  likes: number
  createdAt: string
}

export interface Post {
  id: string
  authorId: string
  author?: User
  title: string
  category: string
  content: string
  images: string[]
  likeCount: number
  commentCount: number
  viewCount: number
  liked: boolean
  favorited: boolean
  comments?: Comment[]
  createdAt: string
}

export interface UserProfile {
  nickname?: string
  avatar?: string
  bio?: string
}

export interface VerifyRequest {
  realName: string
  idCard: string
  idFrontImage: string
  idBackImage: string
}

export type VerifyStatus = 'pending' | 'approved' | 'rejected'

export interface ListingInput {
  title: string
  description: string
  type: ListingType
  city: string
  address: string
  latitude: number
  longitude: number
  maxGuests: number
  bedrooms: number
  beds: number
  bathrooms: number
  images: string[]
  coverImage: string
  amenities: string[]
  rules: ListingRules
  availableDates: DateRange[]
  blockedDates: string[]
  minNights: number
  maxNights: number
}
