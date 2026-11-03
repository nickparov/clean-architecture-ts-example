import type { FetchTransactionsQuery } from '../types/FetchTransactionsQuery'

const PAGE_LIMIT = 50

export function getInitialQuery(userId: string): FetchTransactionsQuery {
  return {
    userId,
    limit: PAGE_LIMIT,
    offset: 0,
  }
}
