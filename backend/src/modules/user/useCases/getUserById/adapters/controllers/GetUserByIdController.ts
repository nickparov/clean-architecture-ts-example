/**
 * Inbound adapter: raw request → GetUserByIdInput.
 * Requires a non-empty id string.
 */
import { AppError } from '../../../../../../shared/http/errors'
import type { GetUserByIdInput } from '../../types/GetUserByIdInput'
import type { GetUserByIdRequest } from './GetUserByIdRequest'

export class GetUserByIdController {
  toInput(request: GetUserByIdRequest): GetUserByIdInput {
    if (!request.id) {
      throw new AppError('User id is required', 400)
    }

    return { id: request.id }
  }
}
