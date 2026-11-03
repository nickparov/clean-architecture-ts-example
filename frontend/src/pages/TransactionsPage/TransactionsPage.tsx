import { Navigate, useParams } from 'react-router-dom'
import type { TransactionRepo } from '../../application/repositories/TransactionRepo'
import type { UserRepo } from '../../application/repositories/UserRepo'
import { LoadingSpinner } from '../../components/LoadingSpinner'
import { useUserLookup } from '../../hooks/useUserLookup'
import { Heading } from './components/Heading'
import { Layout } from './components/Layout'
import { TransactionsContent } from './components/TransactionsContent'
import { UserId } from './components/UserId'

type TransactionsPageProps = {
  userRepo: UserRepo
  transactionRepo: TransactionRepo
}

export function TransactionsPage({ userRepo, transactionRepo }: TransactionsPageProps) {
  const { userId = '' } = useParams<{ userId: string }>()
  const { isLoading, isFound, isNotFound } = useUserLookup(userRepo, userId)

  if (isNotFound) {
    return <Navigate to="/" replace />
  }

  return (
    <Layout>
      {isLoading && <LoadingSpinner />}

      {isFound && (
        <>
          <Heading />
          <UserId userId={userId} />
          <TransactionsContent userId={userId} transactionRepo={transactionRepo} />
        </>
      )}
    </Layout>
  )
}
