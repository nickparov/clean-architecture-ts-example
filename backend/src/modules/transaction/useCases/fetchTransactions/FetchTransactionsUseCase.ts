/**
 * Application entry for listing a user's transactions.
 * Depends on TransactionRepo only — no Express or Sequelize types.
 */
import type { TransactionRepo } from '../../ports/TransactionRepo'
import type { FetchTransactionsInput } from './types/FetchTransactionsInput'
import type { FetchTransactionsOutput } from './types/FetchTransactionsOutput'

export class FetchTransactionsUseCase {
  constructor(private readonly transactionRepo: TransactionRepo) {}

  execute(input: FetchTransactionsInput): Promise<FetchTransactionsOutput> {
    return this.transactionRepo.fetch(input)
  }
}
