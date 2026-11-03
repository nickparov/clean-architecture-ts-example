/**
 * Transaction module composition root.
 * Wires SqliteTransactionRepo into fetchTransactions and mounts HTTP routes.
 */
import { SqliteTransactionRepo } from './adapters/SqliteTransactionRepo'
import { createTransactionRoutes } from './http/createTransactionRoutes'
import {
  FetchTransactionsController,
  FetchTransactionsPresenter,
  FetchTransactionsUseCase,
} from './useCases/fetchTransactions'

export function createTransactionModule() {
  const transactionRepo = new SqliteTransactionRepo()

  const fetchTransactionsUseCase = new FetchTransactionsUseCase(transactionRepo)
  const fetchTransactionsController = new FetchTransactionsController()
  const fetchTransactionsPresenter = new FetchTransactionsPresenter()

  const routes = createTransactionRoutes({
    fetchTransactionsUseCase,
    fetchTransactionsController,
    fetchTransactionsPresenter,
  })

  return { routes }
}
