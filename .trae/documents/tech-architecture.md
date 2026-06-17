## 1. 架构设计

```mermaid
graph TD
    subgraph "前端层"
        A["React 18 + TypeScript"]
        B["React Router 路由管理"]
        C["Zustand 状态管理"]
        D["TailwindCSS 样式"]
        E["Lucide React 图标"]
    end
    
    subgraph "后端层"
        F["Express.js + TypeScript"]
        G["用户管理模块"]
        H["住宿管理模块"]
        I["预约管理模块"]
        J["消息模块"]
        K["评价模块"]
        L["论坛模块"]
        M["积分信用模块"]
    end
    
    subgraph "数据层"
        N["Mock 数据存储 (JSON/内存)"]
        O["文件系统 (图片存储)"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    
    A --> F
    F --> G
    F --> H
    F --> I
    F --> J
    F --> K
    F --> L
    F --> M
    
    G --> N
    H --> N
    I --> N
    J --> N
    K --> N
    L --> N
    M --> N
    H --> O
```

## 2. 技术描述

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **路由管理**: React Router DOM 6
- **状态管理**: Zustand 4
- **样式方案**: TailwindCSS 3
- **图标库**: Lucide React
- **后端框架**: Express.js 4 + TypeScript (ESM模式)
- **数据库**: 内存Mock数据 + JSON文件持久化（便于演示）
- **HTTP客户端**: Fetch API (内置)
- **包管理**: npm (Windows环境默认)

## 3. 路由定义

| 路由路径 | 页面用途 |
|----------|----------|
| / | 首页 - 搜索入口、热门目的地、精选房源、社区动态 |
| /login | 登录页面 |
| /register | 注册页面 |
| /search | 住宿搜索列表页 |
| /listing/:id | 住宿详情页 |
| /host/create | 发布新住宿空间 |
| /host/manage | 我的房源管理 |
| /bookings | 我的预约（房客视角） |
| /requests | 预约申请管理（房东视角） |
| /messages | 站内消息中心 |
| /messages/:conversationId | 具体聊天会话 |
| /profile | 个人中心首页 |
| /profile/edit | 编辑个人资料 |
| /profile/verify | 实名认证中心 |
| /profile/reviews | 我的评价/信用分 |
| /profile/points | 我的积分/积分商城 |
| /forum | 社区论坛首页 |
| /forum/post/:id | 帖子详情页 |
| /forum/create | 发布新帖子 |

## 4. API 定义

### 4.1 通用响应格式

```typescript
interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}
```

### 4.2 用户相关 API

```typescript
// 用户注册
POST /api/auth/register
Request: { phone: string; password: string; nickname?: string }
Response: { token: string; user: User }

// 用户登录
POST /api/auth/login
Request: { phone: string; password: string }
Response: { token: string; user: User }

// 获取当前用户信息
GET /api/users/me
Response: User

// 更新用户资料
PUT /api/users/me
Request: Partial<UserProfile>
Response: User

// 提交实名认证
POST /api/users/verify
Request: { realName: string; idCard: string; idFrontImage: string; idBackImage: string }
Response: { verifyStatus: 'pending' | 'approved' | 'rejected' }

// 用户信息
interface User {
  id: string;
  phone: string;
  nickname: string;
  avatar: string;
  bio?: string;
  realName?: string;
  idCardVerified: boolean;
  addressVerified: boolean;
  creditScore: number;
  points: number;
  totalHostings: number;
  totalStays: number;
  reviewRating: number;
  reviewCount: number;
  createdAt: string;
}
```

### 4.3 住宿相关 API

```typescript
// 获取房源列表（支持筛选）
GET /api/listings?city=&checkin=&checkout=&guests=&type=&sort=
Response: { items: Listing[]; total: number }

// 获取房源详情
GET /api/listings/:id
Response: Listing

// 创建房源
POST /api/listings
Request: ListingInput
Response: Listing

// 更新房源
PUT /api/listings/:id
Request: Partial<ListingInput>
Response: Listing

// 获取我的房源
GET /api/users/me/listings
Response: Listing[]

interface Listing {
  id: string;
  hostId: string;
  host: User;
  title: string;
  description: string;
  type: 'apartment' | 'house' | 'room' | 'couch';
  city: string;
  address: string;
  latitude: number;
  longitude: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  images: string[];
  coverImage: string;
  amenities: string[];
  rules: {
    checkInTime: string;
    checkOutTime: string;
    petsAllowed: boolean;
    smokingAllowed: boolean;
    additionalRules?: string;
  };
  availableDates: { start: string; end: string }[];
  blockedDates: string[];
  minNights: number;
  maxNights: number;
  rating: number;
  reviewCount: number;
  status: 'draft' | 'published' | 'paused';
  createdAt: string;
}
```

### 4.4 预约相关 API

```typescript
// 发起预约申请
POST /api/bookings
Request: { listingId: string; checkIn: string; checkOut: string; guests: number; message: string }
Response: Booking

// 获取我的预约（房客）
GET /api/bookings/mine
Response: Booking[]

// 获取我收到的申请（房东）
GET /api/bookings/received
Response: Booking[]

// 处理预约申请
PUT /api/bookings/:id/status
Request: { status: 'accepted' | 'rejected'; reason?: string }
Response: Booking

// 确认入住完成
PUT /api/bookings/:id/complete
Response: Booking

interface Booking {
  id: string;
  listingId: string;
  listing: Listing;
  guestId: string;
  guest: User;
  hostId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled' | 'no_show';
  rejectReason?: string;
  createdAt: string;
}
```

### 4.5 消息相关 API

```typescript
// 获取会话列表
GET /api/conversations
Response: Conversation[]

// 获取会话消息
GET /api/conversations/:id/messages
Response: Message[]

// 发送消息
POST /api/conversations/:id/messages
Request: { content: string; type: 'text' | 'image' | 'booking_card' }
Response: Message

interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  bookingId?: string;
  updatedAt: string;
}

interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: 'text' | 'image' | 'booking_card';
  read: boolean;
  createdAt: string;
}
```

### 4.6 评价相关 API

```typescript
// 发表评价
POST /api/reviews
Request: { bookingId: string; toUserId: string; rating: number; cleanliness?: number; accuracy?: number; communication?: number; location?: number; comment: string; images?: string[] }
Response: Review

// 获取用户收到的评价
GET /api/users/:id/reviews
Response: { items: Review[]; averageRating: number; totalCount: number }

// 获取房源评价
GET /api/listings/:id/reviews
Response: Review[]

// 获取信用分详情
GET /api/users/me/credit
Response: CreditDetail

interface Review {
  id: string;
  bookingId: string;
  fromUserId: string;
  fromUser: User;
  toUserId: string;
  listingId?: string;
  rating: number;
  cleanliness?: number;
  accuracy?: number;
  communication?: number;
  location?: number;
  comment: string;
  images: string[];
  reply?: string;
  createdAt: string;
}

interface CreditDetail {
  currentScore: number;
  maxScore: number;
  breakdown: { category: string; score: number; description: string }[];
  history: { date: string; change: number; reason: string }[];
}
```

### 4.7 论坛相关 API

```typescript
// 获取帖子列表
GET /api/posts?category=&sort=
Response: { items: Post[]; total: number }

// 获取帖子详情
GET /api/posts/:id
Response: Post

// 发布帖子
POST /api/posts
Request: { title: string; category: string; content: string; images?: string[] }
Response: Post

// 评论帖子
POST /api/posts/:id/comments
Request: { content: string; parentCommentId?: string }
Response: Comment

// 点赞帖子
POST /api/posts/:id/like
Response: { liked: boolean; likeCount: number }

// 收藏帖子
POST /api/posts/:id/favorite
Response: { favorited: boolean }

interface Post {
  id: string;
  authorId: string;
  author: User;
  title: string;
  category: string;
  content: string;
  images: string[];
  likeCount: number;
  commentCount: number;
  viewCount: number;
  liked: boolean;
  favorited: boolean;
  comments: Comment[];
  createdAt: string;
}

interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: User;
  content: string;
  parentCommentId?: string;
  likes: number;
  createdAt: string;
}
```

## 5. 后端服务架构

```mermaid
graph TD
    A["Express App"] --> B["路由层 (Routes)"]
    B --> C["中间件 (Middleware)"]
    C --> D["控制器 (Controllers)"]
    D --> E["服务层 (Services)"]
    E --> F["数据存储 (Data Store)"]
    
    subgraph "中间件"
        C1["认证中间件"]
        C2["错误处理"]
        C3["CORS处理"]
        C4["请求日志"]
    end
    
    subgraph "路由模块"
        B1["Auth 路由"]
        B2["Users 路由"]
        B3["Listings 路由"]
        B4["Bookings 路由"]
        B5["Messages 路由"]
        B6["Reviews 路由"]
        B7["Posts 路由"]
    end
    
    B --> B1
    B --> B2
    B --> B3
    B --> B4
    B --> B5
    B --> B6
    B --> B7
    
    C --> C1
    C --> C2
    C --> C3
    C --> C4
```

后端代码目录结构：
```
api/
├── index.ts              # Express入口
├── routes/               # 路由定义
│   ├── auth.ts
│   ├── users.ts
│   ├── listings.ts
│   ├── bookings.ts
│   ├── messages.ts
│   ├── reviews.ts
│   └── posts.ts
├── controllers/          # 请求处理
│   ├── authController.ts
│   ├── userController.ts
│   ├── listingController.ts
│   ├── bookingController.ts
│   ├── messageController.ts
│   ├── reviewController.ts
│   └── postController.ts
├── services/             # 业务逻辑
│   ├── authService.ts
│   ├── userService.ts
│   ├── listingService.ts
│   ├── bookingService.ts
│   ├── messageService.ts
│   ├── reviewService.ts
│   └── postService.ts
├── middleware/           # 中间件
│   └── auth.ts
├── data/                 # Mock数据
│   ├── store.ts
│   └── seed.ts
└── shared/               # 共享类型
    └── types.ts
```

## 6. 数据模型

### 6.1 ER图

```mermaid
erDiagram
    USER ||--o{ LISTING : "发布"
    USER ||--o{ BOOKING : "申请入住"
    LISTING ||--o{ BOOKING : "被预约"
    USER ||--o{ REVIEW : "发表"
    USER ||--o{ REVIEW : "被评价"
    LISTING ||--o{ REVIEW : "拥有"
    BOOKING ||--o| REVIEW : "产生"
    USER ||--o{ POST : "发布"
    POST ||--o{ COMMENT : "拥有"
    USER ||--o{ COMMENT : "发表"
    USER ||--o{ MESSAGE : "发送"
    CONVERSATION ||--o{ MESSAGE : "包含"
    USER }o--o{ CONVERSATION : "参与"
    
    USER {
        string id PK
        string phone
        string password
        string nickname
        string avatar
        string bio
        string realName
        string idCard
        boolean idCardVerified
        boolean addressVerified
        number creditScore
        number points
        number totalHostings
        number totalStays
        number reviewRating
        number reviewCount
        datetime createdAt
    }
    
    LISTING {
        string id PK
        string hostId FK
        string title
        string description
        string type
        string city
        string address
        number latitude
        number longitude
        number maxGuests
        number bedrooms
        number beds
        number bathrooms
        string images
        string coverImage
        string amenities
        string rules
        string availableDates
        string blockedDates
        number minNights
        number maxNights
        number rating
        number reviewCount
        string status
        datetime createdAt
    }
    
    BOOKING {
        string id PK
        string listingId FK
        string guestId FK
        string hostId FK
        date checkIn
        date checkOut
        number guests
        string message
        string status
        string rejectReason
        datetime createdAt
    }
    
    REVIEW {
        string id PK
        string bookingId FK
        string fromUserId FK
        string toUserId FK
        string listingId FK
        number rating
        number cleanliness
        number accuracy
        number communication
        number location
        string comment
        string images
        string reply
        datetime createdAt
    }
    
    POST {
        string id PK
        string authorId FK
        string title
        string category
        string content
        string images
        number likeCount
        number commentCount
        number viewCount
        datetime createdAt
    }
    
    COMMENT {
        string id PK
        string postId FK
        string authorId FK
        string content
        string parentCommentId
        number likes
        datetime createdAt
    }
    
    CONVERSATION {
        string id PK
        string bookingId FK
        datetime updatedAt
    }
    
    MESSAGE {
        string id PK
        string conversationId FK
        string senderId FK
        string content
        string type
        boolean read
        datetime createdAt
    }
```

### 6.2 前端目录结构

```
src/
├── main.tsx              # 应用入口
├── App.tsx               # 根组件
├── index.css             # 全局样式
├── router/
│   └── index.tsx         # 路由配置
├── store/
│   └── useAuthStore.ts   # 认证状态管理
├── components/           # 通用组件
│   ├── Layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Container.tsx
│   ├── Listing/
│   │   ├── ListingCard.tsx
│   │   ├── ListingGrid.tsx
│   │   └── ImageGallery.tsx
│   ├── User/
│   │   ├── UserCard.tsx
│   │   ├── Avatar.tsx
│   │   ├── CreditBadge.tsx
│   │   └── VerifyBadge.tsx
│   ├── Common/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── StarRating.tsx
│   │   ├── Badge.tsx
│   │   └── EmptyState.tsx
│   └── Forum/
│       ├── PostCard.tsx
│       └── CommentItem.tsx
├── pages/
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Search.tsx
│   ├── ListingDetail.tsx
│   ├── CreateListing.tsx
│   ├── ManageListings.tsx
│   ├── Bookings.tsx
│   ├── BookingRequests.tsx
│   ├── Messages.tsx
│   ├── ChatRoom.tsx
│   ├── Profile.tsx
│   ├── EditProfile.tsx
│   ├── VerifyCenter.tsx
│   ├── UserReviews.tsx
│   ├── PointsMall.tsx
│   ├── Forum.tsx
│   ├── PostDetail.tsx
│   └── CreatePost.tsx
├── utils/
│   ├── api.ts            # API请求封装
│   ├── format.ts         # 格式化工具
│   └── constants.ts      # 常量定义
├── types/
│   └── index.ts          # 类型定义
└── assets/
    └── images/           # 静态图片资源
```
