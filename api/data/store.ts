import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import type {
  User,
  Listing,
  Booking,
  Review,
  Post,
  Comment,
  Conversation,
  Message,
} from '../shared/types.js'
import { getSeedData } from './seed.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DATA_FILE = path.join(__dirname, 'database.json')

interface Database {
  users: User[]
  listings: Listing[]
  bookings: Booking[]
  reviews: Review[]
  posts: Post[]
  comments: Comment[]
  conversations: Conversation[]
  messages: Message[]
}

const emptyDatabase: Database = {
  users: [],
  listings: [],
  bookings: [],
  reviews: [],
  posts: [],
  comments: [],
  conversations: [],
  messages: [],
}

let db: Database = { ...emptyDatabase }

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
}

function loadDatabase(): void {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8')
      db = JSON.parse(raw) as Database
    } else {
      db = getSeedData()
      saveDatabase()
    }
  } catch {
    db = getSeedData()
    saveDatabase()
  }
}

function saveDatabase(): void {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf-8')
  } catch (error) {
    console.error('Failed to save database:', error)
  }
}

function resetDatabase(): void {
  db = getSeedData()
  saveDatabase()
}

loadDatabase()

type EntityKeys = keyof Database

type EntityOf<K extends EntityKeys> = Database[K][number]

function findAll<K extends EntityKeys>(key: K): Database[K] {
  return [...db[key]] as Database[K]
}

function findById<K extends EntityKeys>(key: K, id: string): EntityOf<K> | undefined {
  return db[key].find((item) => (item as { id: string }).id === id) as EntityOf<K> | undefined
}

function create<K extends EntityKeys>(key: K, data: Omit<EntityOf<K>, 'id' | 'createdAt'>): EntityOf<K> {
  const now = new Date().toISOString()
  const entity = {
    ...data,
    id: generateId(),
    createdAt: now,
  } as unknown as EntityOf<K>
  ;(db[key] as EntityOf<K>[]).push(entity)
  saveDatabase()
  return entity
}

function update<K extends EntityKeys>(
  key: K,
  id: string,
  data: Partial<EntityOf<K>>,
): EntityOf<K> | undefined {
  const index = db[key].findIndex((item) => (item as { id: string }).id === id)
  if (index === -1) return undefined
  ;(db[key] as EntityOf<K>[])[index] = {
    ...(db[key][index] as EntityOf<K>),
    ...data,
  }
  saveDatabase()
  return db[key][index] as EntityOf<K>
}

function remove<K extends EntityKeys>(key: K, id: string): boolean {
  const index = db[key].findIndex((item) => (item as { id: string }).id === id)
  if (index === -1) return false
  ;(db[key] as EntityOf<K>[]).splice(index, 1)
  saveDatabase()
  return true
}

function filter<K extends EntityKeys>(
  key: K,
  predicate: (item: EntityOf<K>) => boolean,
): EntityOf<K>[] {
  return (db[key] as EntityOf<K>[]).filter(predicate)
}

function findOne<K extends EntityKeys>(
  key: K,
  predicate: (item: EntityOf<K>) => boolean,
): EntityOf<K> | undefined {
  return (db[key] as EntityOf<K>[]).find(predicate)
}

export const store = {
  generateId,
  resetDatabase,
  users: {
    findAll: () => findAll('users'),
    findById: (id: string) => findById('users', id),
    findByPhone: (phone: string) => findOne('users', (u) => u.phone === phone),
    create: (data: Omit<User, 'id' | 'createdAt'>) => create('users', data),
    update: (id: string, data: Partial<User>) => update('users', id, data),
    delete: (id: string) => remove('users', id),
    filter: (predicate: (item: User) => boolean) => filter('users', predicate),
  },
  listings: {
    findAll: () => findAll('listings'),
    findById: (id: string) => findById('listings', id),
    create: (data: Omit<Listing, 'id' | 'createdAt'>) => create('listings', data),
    update: (id: string, data: Partial<Listing>) => update('listings', id, data),
    delete: (id: string) => remove('listings', id),
    filter: (predicate: (item: Listing) => boolean) => filter('listings', predicate),
  },
  bookings: {
    findAll: () => findAll('bookings'),
    findById: (id: string) => findById('bookings', id),
    create: (data: Omit<Booking, 'id' | 'createdAt'>) => create('bookings', data),
    update: (id: string, data: Partial<Booking>) => update('bookings', id, data),
    delete: (id: string) => remove('bookings', id),
    filter: (predicate: (item: Booking) => boolean) => filter('bookings', predicate),
  },
  reviews: {
    findAll: () => findAll('reviews'),
    findById: (id: string) => findById('reviews', id),
    create: (data: Omit<Review, 'id' | 'createdAt'>) => create('reviews', data),
    update: (id: string, data: Partial<Review>) => update('reviews', id, data),
    delete: (id: string) => remove('reviews', id),
    filter: (predicate: (item: Review) => boolean) => filter('reviews', predicate),
  },
  posts: {
    findAll: () => findAll('posts'),
    findById: (id: string) => findById('posts', id),
    create: (data: Omit<Post, 'id' | 'createdAt'>) => create('posts', data),
    update: (id: string, data: Partial<Post>) => update('posts', id, data),
    delete: (id: string) => remove('posts', id),
    filter: (predicate: (item: Post) => boolean) => filter('posts', predicate),
  },
  comments: {
    findAll: () => findAll('comments'),
    findById: (id: string) => findById('comments', id),
    create: (data: Omit<Comment, 'id' | 'createdAt'>) => create('comments', data),
    update: (id: string, data: Partial<Comment>) => update('comments', id, data),
    delete: (id: string) => remove('comments', id),
    filter: (predicate: (item: Comment) => boolean) => filter('comments', predicate),
  },
  conversations: {
    findAll: () => findAll('conversations'),
    findById: (id: string) => findById('conversations', id),
    create: (data: Omit<Conversation, 'id' | 'createdAt'>) =>
      create('conversations', { ...data, updatedAt: new Date().toISOString() } as Omit<
        Conversation,
        'id'
      >),
    update: (id: string, data: Partial<Conversation>) => update('conversations', id, data),
    delete: (id: string) => remove('conversations', id),
    filter: (predicate: (item: Conversation) => boolean) => filter('conversations', predicate),
  },
  messages: {
    findAll: () => findAll('messages'),
    findById: (id: string) => findById('messages', id),
    create: (data: Omit<Message, 'id' | 'createdAt'>) => create('messages', data),
    update: (id: string, data: Partial<Message>) => update('messages', id, data),
    delete: (id: string) => remove('messages', id),
    filter: (predicate: (item: Message) => boolean) => filter('messages', predicate),
  },
}
