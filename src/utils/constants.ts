import type { ListingType } from '../types'

export const AMENITIES = [
  { id: 'wifi', name: 'WiFi', icon: 'Wifi' },
  { id: 'kitchen', name: '厨房', icon: 'ChefHat' },
  { id: 'parking', name: '免费停车位', icon: 'Car' },
  { id: 'ac', name: '空调', icon: 'Snowflake' },
  { id: 'heating', name: '暖气', icon: 'Flame' },
  { id: 'washer', name: '洗衣机', icon: 'WashingMachine' },
  { id: 'tv', name: '电视', icon: 'Tv' },
  { id: 'pool', name: '游泳池', icon: 'Waves' },
  { id: 'gym', name: '健身房', icon: 'Dumbbell' },
  { id: 'elevator', name: '电梯', icon: 'ArrowUpDown' },
  { id: 'workspace', name: '工作空间', icon: 'Laptop' },
  { id: 'pet', name: '宠物友好', icon: 'PawPrint' },
  { id: 'smoke', name: '吸烟区', icon: 'Cigarette' },
  { id: 'bbq', name: '烧烤设备', icon: 'Flame' },
  { id: 'balcony', name: '阳台', icon: 'Mountain' },
  { id: 'hot_tub', name: '热水浴缸', icon: 'Bath' },
] as const

export type AmenityId = (typeof AMENITIES)[number]['id']

export const LISTING_TYPES: { id: ListingType; name: string; description: string }[] = [
  {
    id: 'apartment',
    name: '整间公寓',
    description: '整套公寓，拥有独立空间',
  },
  {
    id: 'house',
    name: '整套房屋',
    description: '独栋房屋，更私密更宽敞',
  },
  {
    id: 'room',
    name: '独立房间',
    description: '独立卧室，共享公共区域',
  },
  {
    id: 'couch',
    name: '沙发客',
    description: '沙发或共享空间，经济实惠',
  },
]

export const FORUM_CATEGORIES = [
  { id: 'travel', name: '旅行分享', color: 'bg-blue-100 text-blue-700' },
  { id: 'tips', name: '住宿攻略', color: 'bg-green-100 text-green-700' },
  { id: 'culture', name: '文化交流', color: 'bg-purple-100 text-purple-700' },
  { id: 'food', name: '美食推荐', color: 'bg-orange-100 text-orange-700' },
  { id: 'question', name: '求助问答', color: 'bg-red-100 text-red-700' },
  { id: 'general', name: '闲聊讨论', color: 'bg-gray-100 text-gray-700' },
] as const

export type ForumCategoryId = (typeof FORUM_CATEGORIES)[number]['id']

export const CITIES = [
  { id: 'beijing', name: '北京', province: '北京市' },
  { id: 'shanghai', name: '上海', province: '上海市' },
  { id: 'guangzhou', name: '广州', province: '广东省' },
  { id: 'shenzhen', name: '深圳', province: '广东省' },
  { id: 'hangzhou', name: '杭州', province: '浙江省' },
  { id: 'chengdu', name: '成都', province: '四川省' },
  { id: 'nanjing', name: '南京', province: '江苏省' },
  { id: 'wuhan', name: '武汉', province: '湖北省' },
  { id: 'xian', name: '西安', province: '陕西省' },
  { id: 'chongqing', name: '重庆', province: '重庆市' },
  { id: 'suzhou', name: '苏州', province: '江苏省' },
  { id: 'tianjin', name: '天津', province: '天津市' },
  { id: 'xiamen', name: '厦门', province: '福建省' },
  { id: 'qingdao', name: '青岛', province: '山东省' },
  { id: 'dali', name: '大理', province: '云南省' },
  { id: 'lijiang', name: '丽江', province: '云南省' },
  { id: 'sanya', name: '三亚', province: '海南省' },
  { id: 'harbin', name: '哈尔滨', province: '黑龙江省' },
]

export const CREDIT_SCORE_RULES = {
  MAX_SCORE: 1000,
  MIN_SCORE: 0,
  INITIAL_SCORE: 700,
  LEVELS: [
    { min: 0, max: 300, name: '极差', color: 'text-red-600', bgColor: 'bg-red-100' },
    { min: 300, max: 500, name: '较差', color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { min: 500, max: 650, name: '一般', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    { min: 650, max: 800, name: '良好', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { min: 800, max: 900, name: '优秀', color: 'text-green-600', bgColor: 'bg-green-100' },
    { min: 900, max: 1000, name: '极佳', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
  ],
  ACTIONS: {
    COMPLETE_BOOKING_GUEST: { score: 10, reason: '完成住宿（房客）' },
    COMPLETE_BOOKING_HOST: { score: 10, reason: '完成接待（房东）' },
    POSITIVE_REVIEW: { score: 5, reason: '获得好评' },
    NEGATIVE_REVIEW: { score: -20, reason: '获得差评' },
    CANCEL_BOOKING_LATE: { score: -30, reason: '超时取消预约' },
    NO_SHOW: { score: -50, reason: '未按约定入住' },
    VERIFY_ID_CARD: { score: 50, reason: '完成实名认证' },
    VERIFY_ADDRESS: { score: 30, reason: '完成地址认证' },
  },
} as const

export const BOOKING_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: { label: '待确认', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  accepted: { label: '已确认', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  rejected: { label: '已拒绝', color: 'bg-red-100 text-red-700 border-red-200' },
  completed: { label: '已完成', color: 'bg-green-100 text-green-700 border-green-200' },
  cancelled: { label: '已取消', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  no_show: { label: '未入住', color: 'bg-orange-100 text-orange-700 border-orange-200' },
}

export const LISTING_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'bg-gray-100 text-gray-700' },
  published: { label: '已发布', color: 'bg-green-100 text-green-700' },
  paused: { label: '已下架', color: 'bg-yellow-100 text-yellow-700' },
}
