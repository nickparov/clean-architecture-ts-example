import type { User } from '../../../../domain/User'
import type { SortOrder, UserSortBy } from '../../../../shared/format/types'
import type { TableColumn, TableColumnAriaSort } from '../../../../components/Table'
import { SORT_BY, SORT_ORDER } from '../../../../shared/format/constants'
import { formatDate } from '../../../../shared/format/formatDate'
import { sortLabel } from '../../../../shared/format/sortLabel'

type BuildUserColumnsArgs = {
  sortBy: UserSortBy
  sortOrder: SortOrder
  onSortChange: (sortBy: UserSortBy) => void
}

export function buildUserColumns({
  sortBy,
  sortOrder,
  onSortChange,
}: BuildUserColumnsArgs): TableColumn<User>[] {
  return [
    {
      key: SORT_BY.NAME,
      header: `Name${sortLabel(sortBy, SORT_BY.NAME, sortOrder)}`,
      render: (user) => user.name,
      onHeaderClick: () => onSortChange(SORT_BY.NAME),
      ariaSort: toAriaSort(sortBy, SORT_BY.NAME, sortOrder),
    },
    {
      key: SORT_BY.REGISTRATION_DATE,
      header: `Registration Date${sortLabel(sortBy, SORT_BY.REGISTRATION_DATE, sortOrder)}`,
      render: (user) => formatDate(user.registrationDate),
      onHeaderClick: () => onSortChange(SORT_BY.REGISTRATION_DATE),
      ariaSort: toAriaSort(sortBy, SORT_BY.REGISTRATION_DATE, sortOrder),
    },
    {
      key: 'country',
      header: 'Country',
      render: (user) => user.country,
    },
    {
      key: 'serviceLevel',
      header: 'Service Level',
      render: (user) => user.serviceLevel,
    },
    {
      key: 'id',
      header: 'ID',
      render: (user) => user.id,
    },
  ]
}

function toAriaSort(
  activeSortBy: UserSortBy,
  column: UserSortBy,
  sortOrder: SortOrder,
): TableColumnAriaSort {
  if (activeSortBy !== column) {
    return 'none'
  }

  return sortOrder === SORT_ORDER.ASC ? 'ascending' : 'descending'
}
