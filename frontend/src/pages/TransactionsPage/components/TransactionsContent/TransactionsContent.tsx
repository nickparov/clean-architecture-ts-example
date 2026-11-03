import type { TransactionRepo } from '../../../../application/repositories/TransactionRepo'
import { LoadingSpinner } from '../../../../components/LoadingSpinner'
import { useFetchResource } from '../../../../hooks/useFetchResource'
import { getInitialQuery } from '../../utils/getInitialQuery'
import { Content } from '../Content'
import { Error } from '../Error'
import { useWatchUserChange } from './hooks/useWatchUserChange'

type TransactionsContentProps = {
  userId: string
  transactionRepo: TransactionRepo
}

export function TransactionsContent({ userId, transactionRepo }: TransactionsContentProps) {
  const { isLoading, data, error, query, setQuery, setPage } = useFetchResource(
    transactionRepo,
    () => getInitialQuery(userId),
  )

  // Sync query.userId when the route :userId changes while this page stays mounted
  useWatchUserChange(userId, query.userId, setQuery)

  const showLoadingSpinner = isLoading
  const showError = !isLoading && Boolean(error)
  const showContent = !isLoading && !error && data != null

  return (
    <>
      {showLoadingSpinner && <LoadingSpinner />}

      {showError && error && <Error message={error} />}

      {showContent && data && (
        <Content
          transactions={data.data}
          rowNumberOffset={data.offset}
          total={data.total}
          limit={data.limit}
          offset={data.offset}
          onPageChange={setPage}
        />
      )}
    </>
  )
}
