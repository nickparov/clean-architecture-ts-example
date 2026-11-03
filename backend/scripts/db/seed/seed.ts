/**
 * Dev seed: wipe users/transactions, insert 100 users + 1000 linked transactions.
 * Run via the package seed script after the DB is available.
 */
import { randomUUID } from 'node:crypto'
import type { ServiceLevel } from '../../../src/domain/User'
import { bootstrapDatabase } from '../../../src/infrastructure/persistence/sqlite/bootstrap'
import { TransactionModel, UserModel } from '../../../src/infrastructure/persistence/sqlite/models'
import { sequelize } from '../../../src/infrastructure/persistence/sqlite/sequelize'
import {
  buildPrice,
  buildServiceId,
  buildUserName,
  pickRandom,
  randomDateWithinYears,
} from './utils'

const USER_COUNT = 100
const TRANSACTION_COUNT = 1000

const SERVICE_LEVELS: ServiceLevel[] = ['basic', 'premium', 'elite']

const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Brazil',
  'Japan',
  'Australia',
  'India',
  'Mexico',
  'Netherlands',
  'Sweden',
  'Poland',
]

async function seed(): Promise<void> {
  // Ensure schema/models are ready before writing
  await bootstrapDatabase()

  await sequelize.transaction(async (transaction) => {
    // FK-safe wipe: transactions reference users (userId), so delete children first.
    // Deleting users first would fail (or cascade unexpectedly) while rows still point at them.
    await TransactionModel.destroy({ where: {}, transaction })
    await UserModel.destroy({ where: {}, transaction })

    // Build in-memory users (ids needed so transactions can reference them)
    const users = Array.from({ length: USER_COUNT }, () => ({
      id: randomUUID(),
      name: buildUserName(),
      registrationDate: randomDateWithinYears(5),
      country: pickRandom(COUNTRIES),
      serviceLevel: pickRandom(SERVICE_LEVELS),
    }))

    await UserModel.bulkCreate(users, { transaction })

    // Each transaction picks a random seeded user
    const transactions = Array.from({ length: TRANSACTION_COUNT }, () => {
      const user = pickRandom(users)

      return {
        transactionId: randomUUID(),
        serviceId: buildServiceId(),
        price: buildPrice(),
        serviceDate: randomDateWithinYears(3),
        userId: user.id,
      }
    })

    await TransactionModel.bulkCreate(transactions, { transaction })
  })

  console.log(`Seeded ${USER_COUNT} users and ${TRANSACTION_COUNT} transactions`)
  await sequelize.close()
}

seed().catch(async (error) => {
  console.error('Seed failed', error)
  await sequelize.close()
  process.exit(1)
})
