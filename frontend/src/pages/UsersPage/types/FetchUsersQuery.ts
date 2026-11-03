import type { SortOrder, UserSortBy } from '../../../shared/format/types'

export type FetchUsersQuery = {
  limit: number
  offset: number
  sortBy: UserSortBy
  sortOrder: SortOrder
}
