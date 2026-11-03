export const DEFAULT_LIMIT = 50
export const DEFAULT_OFFSET = 0

export type PaginationQuery = {
  limit: number
  offset: number
}

export function parsePagination(rawLimit?: string, rawOffset?: string): PaginationQuery {
  const limit = rawLimit === undefined ? DEFAULT_LIMIT : Number(rawLimit)
  const offset = rawOffset === undefined ? DEFAULT_OFFSET : Number(rawOffset)

  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error('limit must be a positive integer')
  }

  if (!Number.isInteger(offset) || offset < 0) {
    throw new Error('offset must be a non-negative integer')
  }

  return { limit, offset }
}

export type PagedResult<T> = {
  data: T[]
  total: number
  limit: number
  offset: number
}
