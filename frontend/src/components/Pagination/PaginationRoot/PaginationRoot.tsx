import { useMemo } from 'react'
import { PaginationButton } from '../PaginationButton'
import { getPaginationState } from '../shared/getPaginationState'
import { paginationNavClassName } from '../shared/paginationClassNames'

type PaginationProps = {
  total: number
  limit: number
  offset: number
  onPageChange: (page: number) => void
}

export function Pagination({ total, limit, offset, onPageChange }: PaginationProps) {
  const { currentPage, pages } = useMemo(
    () => getPaginationState(total, limit, offset),
    [total, limit, offset],
  )

  return (
    <nav className={paginationNavClassName} aria-label="Pagination">
      {pages.map((page) => (
        <PaginationButton
          key={page}
          page={page}
          isActive={page === currentPage}
          onPageChange={onPageChange}
        />
      ))}
    </nav>
  )
}
