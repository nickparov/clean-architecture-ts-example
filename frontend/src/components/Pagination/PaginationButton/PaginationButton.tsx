import { memo, useCallback, useMemo } from 'react'
import { paginationButtonClassName } from './paginationButtonClassNames'

type PaginationButtonProps = {
  page: number
  isActive: boolean
  onPageChange: (page: number) => void
}

export const PaginationButton = memo(function PaginationButton({
  page,
  isActive,
  onPageChange,
}: PaginationButtonProps) {
  const className = useMemo(() => paginationButtonClassName(isActive), [isActive])

  const handleClick = useCallback(() => {
    onPageChange(page)
  }, [onPageChange, page])

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label={`Page ${page}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {page}
    </button>
  )
})
