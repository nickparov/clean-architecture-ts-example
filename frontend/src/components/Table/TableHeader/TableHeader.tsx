/**
 * thead row: fixed "#" header, then one TableHeaderCell per column config.
 * Sortability comes from each column's onHeaderClick / ariaSort — Header just wires them through.
 */
import { memo } from 'react'
import { TableHeaderCell } from '../TableHeaderCell'
import type { TableColumn } from '../shared/types'
import {
  headerGroupClassName,
  rowNumberHeaderClassName,
} from './tableHeaderClassNames'

type TableHeaderProps<TRow> = {
  columns: TableColumn<TRow>[]
}

function TableHeaderComponent<TRow>({ columns }: TableHeaderProps<TRow>) {
  return (
    <thead className={headerGroupClassName}>
      <tr>
        {/* Matches the body's leading row-number column */}
        <th className={rowNumberHeaderClassName} scope="col">
          #
        </th>
        {columns.map((column) => (
          <TableHeaderCell
            key={column.key}
            label={column.header}
            onClick={column.onHeaderClick}
            ariaSort={column.ariaSort}
          />
        ))}
      </tr>
    </thead>
  )
}

export const TableHeader = memo(TableHeaderComponent) as typeof TableHeaderComponent
