export type PagedResult<TItem> = {
  data: TItem[]
  total: number
  limit: number
  offset: number
}

export interface RepoPort<TQuery, TItem> {
  fetch(query: TQuery): Promise<PagedResult<TItem>>
}
