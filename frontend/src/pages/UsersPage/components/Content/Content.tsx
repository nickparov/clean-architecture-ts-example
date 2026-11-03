import type { User } from '../../../../domain/User'
import type { SortOrder, UserSortBy } from '../../../../shared/format/types'
import { Pagination } from '../../../../components/Pagination'
import { UsersTable } from '../UsersTable'

type ContentProps = {
  users: User[]
  sortBy: UserSortBy
  sortOrder: SortOrder
  rowNumberOffset: number
  total: number
  limit: number
  offset: number
  onSortChange: (sortBy: UserSortBy) => void
  onUserClick: (user: User) => void
  onPageChange: (page: number) => void
}

export function Content({
  users,
  sortBy,
  sortOrder,
  rowNumberOffset,
  total,
  limit,
  offset,
  onSortChange,
  onUserClick,
  onPageChange,
}: ContentProps) {
  return (
    <>
      <UsersTable
        users={users}
        sortBy={sortBy}
        sortOrder={sortOrder}
        rowNumberOffset={rowNumberOffset}
        onSortChange={onSortChange}
        onUserClick={onUserClick}
      />
      <Pagination
        total={total}
        limit={limit}
        offset={offset}
        onPageChange={onPageChange}
      />
    </>
  )
}
