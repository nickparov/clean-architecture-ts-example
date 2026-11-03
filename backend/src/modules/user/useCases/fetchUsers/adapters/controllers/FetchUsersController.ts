/**
 * Inbound adapter: raw request → FetchUsersInput.
 * Validates pagination and sort; throws AppError on bad values.
 */
import { AppError } from '../../../../../../shared/http/errors'
import { parsePagination } from '../../../../../../shared/http/pagination'
import type { FetchUsersInput, SortOrder, UserSortBy } from '../../types/FetchUsersInput'
import type { FetchUsersRequest } from './FetchUsersRequest'

const ALLOWED_SORT_BY = new Set<UserSortBy>(['name', 'registrationDate'])
const ALLOWED_SORT_ORDER = new Set<SortOrder>(['asc', 'desc'])

export class FetchUsersController {
  toInput(request: FetchUsersRequest): FetchUsersInput {
    const { limit, offset } = parsePagination(request.limit, request.offset)

    return {
      limit,
      offset,
      sortBy: parseSortBy(request.sortBy),
      sortOrder: parseSortOrder(request.sortOrder),
    }
  }
}

function parseSortBy(raw?: string): UserSortBy {
  if (raw === undefined) {
    return 'name'
  }

  if (!ALLOWED_SORT_BY.has(raw as UserSortBy)) {
    throw new AppError('sortBy must be name or registrationDate', 400)
  }

  return raw as UserSortBy
}

function parseSortOrder(raw?: string): SortOrder {
  if (raw === undefined) {
    return 'asc'
  }

  if (!ALLOWED_SORT_ORDER.has(raw as SortOrder)) {
    throw new AppError('sortOrder must be asc or desc', 400)
  }

  return raw as SortOrder
}
