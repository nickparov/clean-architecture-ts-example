/**
 * SQLite/Sequelize adapter for TransactionRepo.
 * Filters by userId, pages results, newest serviceDate first.
 */
import type { Transaction } from '../../../domain/Transaction'
import { TransactionModel } from '../../../infrastructure/persistence/sqlite/models'
import type { TransactionRepo } from '../ports/TransactionRepo'
import type { FetchTransactionsInput } from '../useCases/fetchTransactions/types/FetchTransactionsInput'
import type { FetchTransactionsOutput } from '../useCases/fetchTransactions/types/FetchTransactionsOutput'

function toTransaction(model: TransactionModel): Transaction {
  return {
    transactionId: model.transactionId,
    serviceId: model.serviceId,
    price: Number(model.price),
    serviceDate: model.serviceDate,
    userId: model.userId,
  }
}

export class SqliteTransactionRepo implements TransactionRepo {
  async fetch(query: FetchTransactionsInput): Promise<FetchTransactionsOutput> {
    const { rows, count } = await TransactionModel.findAndCountAll({
      where: { userId: query.userId },
      limit: query.limit,
      offset: query.offset,
      order: [['serviceDate', 'DESC']],
    })

    return {
      data: rows.map(toTransaction),
      total: count,
      limit: query.limit,
      offset: query.offset,
    }
  }
}
