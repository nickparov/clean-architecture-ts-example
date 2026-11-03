/**
 * Composition root: wire infrastructure + modules, then start HTTP.
 * Keeps framework/DB setup out of feature modules.
 */
import { createApp } from './infrastructure/http/createApp'
import { bootstrapDatabase } from './infrastructure/persistence/sqlite/bootstrap'
import { createTransactionModule } from './modules/transaction'
import { createUserModule } from './modules/user'

const PORT = Number(process.env.PORT ?? 3001)

async function startServer(): Promise<void> {
  // Ensure SQLite file/dir exist and schema is synced before handling traffic
  await bootstrapDatabase()

  // Build vertical slices (repo → use case → controller → routes)
  const userModule = createUserModule()
  const transactionModule = createTransactionModule()

  // Express app: middleware, /health, API mounts, error handler
  const app = createApp({
    userRoutes: userModule.routes,
    transactionRoutes: transactionModule.routes,
  })

  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start server', error)
  process.exit(1)
})
