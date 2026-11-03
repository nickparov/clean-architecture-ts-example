import type { SortOrder } from './types'
import { SORT_ORDER } from './constants'

export function sortLabel<TSortBy extends string>(
  activeSortBy: TSortBy,
  column: TSortBy,
  sortOrder: SortOrder,
): string {
  if (activeSortBy !== column) {
    return ''
  }

  return sortOrder === SORT_ORDER.ASC ? ' ↑' : ' ↓'
}
