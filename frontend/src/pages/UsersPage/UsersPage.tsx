import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import type { UserRepo } from '../../application/repositories/UserRepo'
import type { User } from '../../domain/User'
import type { UserSortBy } from '../../shared/format/types'
import { LoadingSpinner } from '../../components/LoadingSpinner'
import { useFetchResource } from '../../hooks/useFetchResource'
import { flipSortOrder, SORT_ORDER } from '../../shared/format/constants'
import { getInitialQuery } from './utils/getInitialQuery'
import { getUserId } from './utils/getUserId'
import { Content } from './components/Content'
import { Error } from './components/Error'
import { Heading } from './components/Heading'
import { Layout } from './components/Layout'

type UsersPageProps = {
  userRepo: UserRepo
}

export function UsersPage({ userRepo }: UsersPageProps) {
  const navigate = useNavigate()
  const { isLoading, data, error, query, setQuery, setPage } = useFetchResource(
    userRepo,
    getInitialQuery,
  )

  // Header click → update query → useFetchResource re-fetches → `data` + Content re-render.
  // Same column: flip ASC/DESC. New column: switch sortBy and start ASC. Always reset offset to page 1.
  const handleSortChange = useCallback(
    (sortBy: UserSortBy) => {
      setQuery((previous) => {
        // Same column: flip ASC/DESC.
        if (previous.sortBy === sortBy) {
          return {
            ...previous,
            offset: 0,
            sortOrder: flipSortOrder(previous.sortOrder),
          }
        }

        // New column: switch sortBy and start ASC.
        return {
          ...previous,
          offset: 0,
          sortBy,
          sortOrder: SORT_ORDER.ASC,
        }
      })
    },
    [setQuery],
  )

  const handleUserClick = useCallback(
    (user: User) => {
      navigate(`/users/${getUserId(user)}/transactions`)
    },
    [navigate],
  )

  return (
    <Layout>
      <Heading />

      {isLoading && <LoadingSpinner />}

      {!isLoading && error && <Error message={error} />}

      {!isLoading && !error && data && (
        <Content
          users={data.data}
          sortBy={query.sortBy}
          sortOrder={query.sortOrder}
          rowNumberOffset={data.offset}
          total={data.total}
          limit={data.limit}
          offset={data.offset}
          onSortChange={handleSortChange}
          onUserClick={handleUserClick}
          onPageChange={setPage}
        />
      )}
    </Layout>
  )
}
