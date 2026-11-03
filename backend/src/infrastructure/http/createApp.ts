import cors from 'cors'
import express, { type Application, type Router } from 'express'
import { errorMiddleware } from '../../shared/http/errors'

type CreateAppOptions = {
  userRoutes: Router
  transactionRoutes: Router
}

export function createApp({ userRoutes, transactionRoutes }: CreateAppOptions): Application {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' })
  })

  app.use('/api/users', userRoutes)
  app.use('/api/transactions', transactionRoutes)

  app.use(errorMiddleware)

  return app
}
