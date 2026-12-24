import cors from 'cors'
import express from 'express'
import authRoutes from './modules/auth/auth.routes.js'
import menuRoutes from './modules/menu/menu.routes.js'
import { ApiError, errorMiddleware } from './middleware/error.middleware.js'

const app = express()

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173' }))
app.use(express.json({ limit: '20kb' }))
app.use('/api/auth', authRoutes)
app.use('/api/menu', menuRoutes)
app.use((_request, _response, next) => {
  next(new ApiError(404, 'NOT_FOUND', 'The requested endpoint does not exist.'))
})
app.use(errorMiddleware)

export default app
