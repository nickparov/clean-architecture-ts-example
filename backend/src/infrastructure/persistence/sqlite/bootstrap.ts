/**
 * Prepares the SQLite database before the API serves requests.
 * Creates the data directory if needed, verifies connectivity, then syncs schema.
 */
import fs from 'node:fs'
import path from 'node:path'
import { sequelize } from './sequelize'
// Register models/associations on this Sequelize instance before sync
import './models'

export async function bootstrapDatabase(): Promise<void> {
  // Resolve storage path (DATABASE_PATH override or default data/app.sqlite)
  const databasePath = process.env.DATABASE_PATH
    ?? path.join(process.cwd(), 'data', 'app.sqlite')
  const directoryPath = path.dirname(databasePath)

  // SQLite needs the parent folder to exist before opening the file
  if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true })
  }

  // Confirm the connection works, then create/update tables from model defs
  await sequelize.authenticate()
  await sequelize.sync()
}
