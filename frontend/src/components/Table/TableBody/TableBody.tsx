/**
 * tbody: maps `rows` → TableBodyRow.
 * Derives stable React keys and visible row numbers from offset + index.
 */
import { memo } from 'react'
import { TableBodyRow } from '../TableBodyRow'
import type { TableColumn } from '../shared/types'

type TableBodyProps<TRow> = {
  columns: TableColumn<TRow>[]
  rows: TRow[]
  getRowKey: (row: TRow) => string
  onRowClick?: (row: TRow) => void
  getRowAriaLabel?: (row: TRow) => string
  rowNumberOffset: number
}

function TableBodyComponent<TRow>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  getRowAriaLabel,
  rowNumberOffset,
}: TableBodyProps<TRow>) {
  return (
    <tbody>
      {rows.map((row, index) => {
        // Stable key for React reconciliation
        const rowKey = getRowKey(row)
        // Visible # in the first column (1-based, pagination-aware)
        const rowNumber = rowNumberOffset + index + 1

        return (
          <TableBodyRow
            key={rowKey}
            row={row}
            columns={columns}
            rowNumber={rowNumber}
            onRowClick={onRowClick}
            // Precompute label once here so the row stays presentational
            rowAriaLabel={getRowAriaLabel?.(row)}
          />
        )
      })}
    </tbody>
  )
}

// Cast keeps the generic TRow after memo (memo's types otherwise collapse it)
export const TableBody = memo(TableBodyComponent) as typeof TableBodyComponent
