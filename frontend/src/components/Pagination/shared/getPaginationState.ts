export type PaginationState = {
  totalPages: number
  currentPage: number
  pages: number[]
}

export function getPaginationState(
  total: number,
  limit: number,
  offset: number,
): PaginationState {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const currentPage = Math.floor(offset / limit) + 1
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return {
    totalPages,
    currentPage,
    pages,
  }
}
