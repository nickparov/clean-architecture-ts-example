import type { Transaction } from '../../../../domain/Transaction'
import { Table } from '../../../../components/Table'
import { getTransactionId } from '../../utils/getTransactionId'
import { transactionColumns } from './transactionColumns'

type TransactionsTableProps = {
  transactions: Transaction[]
  rowNumberOffset: number
}

export function TransactionsTable({ transactions, rowNumberOffset }: TransactionsTableProps) {
  return (
    <Table
      columns={transactionColumns}
      rows={transactions}
      getRowKey={getTransactionId}
      rowNumberOffset={rowNumberOffset}
      ariaLabel="Transactions"
    />
  )
}
