/**
 * Inbound adapter: raw request → FetchTransactionsInput.
 * Requires userId; parses pagination via shared helper.
 */
import { AppError } from '../../../../../../shared/http/errors'
import { parsePagination } from '../../../../../../shared/http/pagination'
import type { FetchTransactionsInput } from '../../types/FetchTransactionsInput'
import type { FetchTransactionsRequest } from './FetchTransactionsRequest'

export class FetchTransactionsController {
  toInput(request: FetchTransactionsRequest): FetchTransactionsInput {
    if (!request.userId) {
      throw new AppError('userId query parameter is required', 400)
    }

    const { limit, offset } = parsePagination(request.limit, request.offset)

    return {
      userId: request.userId,
      limit,
      offset,
    }
  }
}
