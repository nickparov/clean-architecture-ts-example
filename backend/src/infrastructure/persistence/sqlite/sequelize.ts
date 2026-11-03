/**
 * Shared Sequelize client for the SQLite adapter.
 * Models and bootstrap import this instance; one connection config for the whole app.
 */
import path from 'node:path'
import { Sequelize } from 'sequelize'

// File path for the SQLite DB (override with DATABASE_PATH)
const databasePath = process.env.DATABASE_PATH
  ?? path.join(process.cwd(), 'data', 'app.sqlite')

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: databasePath,
  // Keep console quiet — SQL logging off in normal runs
  logging: false,
})
