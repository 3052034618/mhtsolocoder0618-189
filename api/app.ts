import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import cors from 'cors'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import authRoutes from './routes/auth.js'
import usersRoutes from './routes/users.js'
import listingsRoutes from './routes/listings.js'
import bookingsRoutes from './routes/bookings.js'
import messagesRoutes from './routes/messages.js'
import reviewsRoutes from './routes/reviews.js'
import postsRoutes from './routes/posts.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config()

const app: express.Application = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/listings', listingsRoutes)
app.use('/api/bookings', bookingsRoutes)
app.use('/api/conversations', messagesRoutes)
app.use('/api/reviews', reviewsRoutes)
app.use('/api/posts', postsRoutes)

app.get(
  '/api/health',
  (_req: Request, res: Response): void => {
    res.status(200).json({
      code: 200,
      message: 'ok',
      data: null,
    })
  },
)

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Server error:', error)
  res.status(500).json({
    code: 500,
    message: '服务器内部错误',
    data: null,
  })
})

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    code: 404,
    message: 'API 不存在',
    data: null,
  })
})

export default app
