import type { Transaction } from '../../../domain/Transaction'

export function getTransactionId(transaction: Transaction): string {
  return transaction.transactionId
}
