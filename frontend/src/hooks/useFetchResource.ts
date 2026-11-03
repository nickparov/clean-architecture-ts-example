import { useCallback, useEffect, useRef, useState } from 'react'
import type { PagedResult, RepoPort } from '../application/ports/RepoPort'
import { toErrorMessage } from '../shared/http/toErrorMessage'

type FetchState<TItem> = {
  isLoading: boolean
  data: PagedResult<TItem> | null
  error: string | null
}

type PageableQuery = {
  limit: number
  offset: number
}

export function useFetchResource<TQuery extends PageableQuery, TItem>(
  repo: RepoPort<TQuery, TItem>,
  getInitialQuery: () => TQuery,
) {
  const [query, setQueryState] = useState(() => getInitialQuery())
  const [state, setState] = useState<FetchState<TItem>>({
    isLoading: true,
    data: null,
    error: null,
  })

  const queryKey = JSON.stringify(query)
  const queryRef = useRef(query)
  queryRef.current = query

  const fetchResource = useCallback(async () => {
    setState((previous) => ({
      ...previous,
      isLoading: true,
      error: null,
    }))

    try {
      const data = await repo.fetch(queryRef.current)
      setState((previous) => ({
        ...previous,
        data,
        error: null,
      }))
    } catch (error) {
      setState((previous) => ({
        ...previous,
        data: null,
        error: toErrorMessage(error),
      }))
    } finally {
      setState((previous) => ({
        ...previous,
        isLoading: false,
      }))
    }
  }, [repo, queryKey])

  useEffect(() => {
    void fetchResource()
  }, [fetchResource])

  const setPage = useCallback((page: number) => {
    setQueryState((previous) => ({
      ...previous,
      offset: (page - 1) * previous.limit,
    }) as TQuery)
  }, [])

  return {
    isLoading: state.isLoading,
    data: state.data,
    error: state.error,
    query,
    setQuery: setQueryState,
    setPage,
    refetch: fetchResource,
  }
}
