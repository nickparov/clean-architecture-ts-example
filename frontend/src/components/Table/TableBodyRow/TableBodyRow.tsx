/**
 * One data row: leading # cell, then each column.render(row).
 * When onRowClick is set, the whole <tr> acts as a keyboard- and mouse-activatable control.
 */
import { memo, useCallback, useMemo, type KeyboardEvent } from 'react'
import type { TableColumn } from '../shared/types'
import {
  bodyCellClassName,
  bodyRowClassName,
  rowNumberCellClassName,
} from './tableBodyRowClassNames'

type TableBodyRowProps<TRow> = {
  row: TRow
  columns: TableColumn<TRow>[]
  rowNumber: number
  onRowClick?: (row: TRow) => void
  rowAriaLabel?: string
}

function TableBodyRowComponent<TRow>({
  row,
  columns,
  rowNumber,
  onRowClick,
  rowAriaLabel,
}: TableBodyRowProps<TRow>) {
  // Drives cursor/hover styles and whether a11y activation attrs are attached
  const isClickable = onRowClick != null
  const className = useMemo(() => bodyRowClassName(isClickable), [isClickable])

  // Mouse: forward the row to the page-level handler (skip if user is selecting text to copy)
  const handleClick = useCallback(() => {
    const selection = window.getSelection()
    if (selection != null && !selection.isCollapsed) {
      return
    }

    onRowClick?.(row)
  }, [onRowClick, row])

  // Keyboard: Enter / Space mirror click (preventDefault stops page scroll on Space)
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTableRowElement>) => {
      if (!onRowClick) {
        return
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onRowClick(row)
      }
    },
    [onRowClick, row],
  )

  return (
    <tr
      className={className}
      onClick={isClickable ? handleClick : undefined}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      tabIndex={isClickable ? 0 : undefined}
      role={isClickable ? 'button' : undefined}
      aria-label={isClickable ? rowAriaLabel : undefined}
    >
      {/* Fixed leading index column */}
      <td className={rowNumberCellClassName}>{rowNumber}.</td>
      {/* Domain cells — table stays agnostic; column.render owns the content */}
      {columns.map((column) => (
        <td key={column.key} className={bodyCellClassName}>
          {column.render(row)}
        </td>
      ))}
    </tr>
  )
}

export const TableBodyRow = memo(TableBodyRowComponent) as typeof TableBodyRowComponent
