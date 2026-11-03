import type { ReactNode } from 'react'

export type TableColumnAriaSort = 'none' | 'ascending' | 'descending'

/**
 * Column contract that drives the whole table.
 * The Table never knows domain fields — pages pass header text + render(row),
 * and optionally sort handlers / aria-sort for interactive headers.
 */
export type TableColumn<TRow> = {
  key: string
  header: string
  /** Cell content for one row. */
  render: (row: TRow) => ReactNode
  /** When set, the header cell becomes clickable (e.g. sort toggle). */
  onHeaderClick?: () => void
  ariaSort?: TableColumnAriaSort
}
