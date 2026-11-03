/**
 * Driven port for transaction persistence.
 * Use cases depend on this interface — not on Sequelize.
 */
import type { FetchTransactionsInput } from '../useCases/fetchTransactions/types/FetchTransactionsInput'
import type { FetchTransactionsOutput } from '../useCases/fetchTransactions/types/FetchTransactionsOutput'

export interface TransactionRepo {
  fetch(query: FetchTransactionsInput): Promise<FetchTransactionsOutput>
}
