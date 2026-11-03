/**
 * Result of FetchTransactionsUseCase — paged domain transactions.
 */
import type { Transaction } from '../../../../../domain/Transaction'
import type { PagedResult } from '../../../../../shared/http/pagination'

export type FetchTransactionsOutput = PagedResult<Transaction>
