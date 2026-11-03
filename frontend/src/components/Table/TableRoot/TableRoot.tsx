/**
 * Entry point for the generic table.
 * Wraps a scroll shell around <table>, then hands columns/rows to Header + Body.
 * Feature pages only supply column defs, data, and optional row click / aria helpers.
 */
import { TableBody } from '../TableBody'
import { TableHeader } from '../TableHeader'
import { tableClassName, tableShellClassName } from '../shared/tableClassNames'
import type { TableColumn } from '../shared/types'

type TableProps<TRow> = {
  columns: TableColumn<TRow>[]
  rows: TRow[]
  getRowKey: (row: TRow) => string
  onRowClick?: (row: TRow) => void
  getRowAriaLabel?: (row: TRow) => string
  /** Continues the # column across pages (page 2 starts at 51 when limit is 50). */
  rowNumberOffset?: number
  ariaLabel: string
}

export function Table<TRow>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  getRowAriaLabel,
  rowNumberOffset = 0,
  ariaLabel,
}: TableProps<TRow>) {
  return (
    <div className={tableShellClassName}>
      <table className={tableClassName} aria-label={ariaLabel}>
        {/* Column headers (incl. fixed #) */}
        <TableHeader columns={columns} />
        {/* One body row per data item */}
        <TableBody
          columns={columns}
          rows={rows}
          getRowKey={getRowKey}
          onRowClick={onRowClick}
          getRowAriaLabel={getRowAriaLabel}
          rowNumberOffset={rowNumberOffset}
        />
      </table>
    </div>
  )
}
