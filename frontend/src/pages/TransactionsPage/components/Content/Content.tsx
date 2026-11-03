import type { Transaction } from '../../../../domain/Transaction'
import { Pagination } from '../../../../components/Pagination'
import { TransactionsTable } from '../TransactionsTable'

type ContentProps = {
  transactions: Transaction[]
  rowNumberOffset: number
  total: number
  limit: number
  offset: number
  onPageChange: (page: number) => void
}

export function Content({
  transactions,
  rowNumberOffset,
  total,
  limit,
  offset,
  onPageChange,
}: ContentProps) {
  return (
    <>
      <TransactionsTable transactions={transactions} rowNumberOffset={rowNumberOffset} />
      <Pagination
        total={total}
        limit={limit}
        offset={offset}
        onPageChange={onPageChange}
      />
    </>
  )
}
