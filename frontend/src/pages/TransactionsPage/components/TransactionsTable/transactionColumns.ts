import type { Transaction } from '../../../../domain/Transaction'
import type { TableColumn } from '../../../../components/Table'
import { formatDate } from '../../../../shared/format/formatDate'
import { formatPrice } from '../../../../shared/format/formatPrice'
import { getTransactionId } from '../../utils/getTransactionId'

export const transactionColumns: TableColumn<Transaction>[] = [
  {
    key: 'transactionId',
    header: 'Transaction ID',
    render: (transaction) => getTransactionId(transaction),
  },
  {
    key: 'serviceId',
    header: 'Service ID',
    render: (transaction) => transaction.serviceId,
  },
  {
    key: 'price',
    header: 'Price',
    render: (transaction) => formatPrice(transaction.price),
  },
  {
    key: 'serviceDate',
    header: 'Service Date',
    render: (transaction) => formatDate(transaction.serviceDate),
  },
  {
    key: 'userId',
    header: 'User ID',
    render: (transaction) => transaction.userId,
  },
]
