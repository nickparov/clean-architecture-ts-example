/**
 * Single <th>. Plain label by default; with onClick it becomes a sortable / activatable header
 * (mouse click + Enter/Space, aria-sort, and a clean aria-label without ↑/↓ markers).
 */
import { memo, useCallback, useMemo, type KeyboardEvent } from 'react'
import type { TableColumnAriaSort } from '../shared/types'
import { headerCellClassName } from './tableHeaderCellClassNames'

type TableHeaderCellProps = {
  label: string
  onClick?: () => void
  ariaSort?: TableColumnAriaSort
}

export const TableHeaderCell = memo(function TableHeaderCell({
  label,
  onClick,
  ariaSort,
}: TableHeaderCellProps) {
  // Same pattern as body rows: styles + a11y attrs only when interactive
  const isClickable = onClick != null
  const className = useMemo(() => headerCellClassName(isClickable), [isClickable])

  // Keyboard activation mirrors click for sortable headers
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTableCellElement>) => {
      if (!onClick) {
        return
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onClick()
      }
    },
    [onClick],
  )

  return (
    <th
      className={className}
      onClick={onClick}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-sort={ariaSort}
      aria-label={isClickable ? `Sort by ${stripSortMarker(label)}` : undefined}
    >
      {label}
    </th>
  )
})

/** Drop trailing ↑/↓ so screen-reader label stays "Sort by Name", not "Sort by Name ↑". */
function stripSortMarker(label: string): string {
  return label.replace(/ [↑↓]$/, '')
}
