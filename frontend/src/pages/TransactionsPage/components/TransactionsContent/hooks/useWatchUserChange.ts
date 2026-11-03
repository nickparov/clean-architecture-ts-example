/**
 * Keeps the transactions query's userId in sync with the route param.
 * When the user navigates to another /users/:userId/transactions URL,
 * this component may stay mounted — so we patch query.userId (and reset to page 1)
 * instead of relying on getInitialQuery, which only runs once.
 */
import { useEffect } from 'react'
import type { FetchTransactionsQuery } from '../../../types/FetchTransactionsQuery'

type SetQuery = (
  next:
    | FetchTransactionsQuery
    | ((previous: FetchTransactionsQuery) => FetchTransactionsQuery),
) => void

export function useWatchUserChange(
  userId: string,
  queryUserId: string,
  setQuery: SetQuery,
): void {
  useEffect(() => {
    // Already aligned — nothing to do (avoids an extra setQuery on first render)
    if (queryUserId === userId) {
      return
    }

    // Route user changed → update filter + jump back to first page → useFetchResource refetches
    setQuery((previous) => ({
      ...previous,
      userId,
      offset: 0,
    }))
  }, [userId, queryUserId, setQuery])
}
