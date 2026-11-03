/**
 * Validated input for FetchUsersUseCase (pagination + sort).
 */
export type UserSortBy = 'name' | 'registrationDate'
export type SortOrder = 'asc' | 'desc'

export type FetchUsersInput = {
  limit: number
  offset: number
  sortBy: UserSortBy
  sortOrder: SortOrder
}
