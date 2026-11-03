import { SORT_BY, SORT_ORDER } from '../../../shared/format/constants'
import type { FetchUsersQuery } from '../types/FetchUsersQuery'

const PAGE_LIMIT = 50

export function getInitialQuery(): FetchUsersQuery {
  return {
    limit: PAGE_LIMIT,
    offset: 0,
    sortBy: SORT_BY.NAME,
    sortOrder: SORT_ORDER.ASC,
  }
}
