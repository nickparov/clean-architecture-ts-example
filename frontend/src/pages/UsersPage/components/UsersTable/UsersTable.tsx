import { useMemo } from 'react'
import type { User } from '../../../../domain/User'
import type { SortOrder, UserSortBy } from '../../../../shared/format/types'
import { Table } from '../../../../components/Table'
import { getUserId } from '../../utils/getUserId'
import { getUserRowAriaLabel } from '../../utils/getUserRowAriaLabel'
import { buildUserColumns } from './userColumns'

type UsersTableProps = {
  users: User[]
  sortBy: UserSortBy
  sortOrder: SortOrder
  rowNumberOffset: number
  onSortChange: (sortBy: UserSortBy) => void
  onUserClick: (user: User) => void
}

export function UsersTable({
  users,
  sortBy,
  sortOrder,
  rowNumberOffset,
  onSortChange,
  onUserClick,
}: UsersTableProps) {
  const columns = useMemo(
    () => buildUserColumns({ sortBy, sortOrder, onSortChange }),
    [sortBy, sortOrder, onSortChange],
  )

  return (
    <Table
      columns={columns}
      rows={users}
      getRowKey={getUserId}
      onRowClick={onUserClick}
      getRowAriaLabel={getUserRowAriaLabel}
      rowNumberOffset={rowNumberOffset}
      ariaLabel="Users"
    />
  )
}
