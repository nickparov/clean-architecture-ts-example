/**
 * Maps use-case output → GetUserByIdResponse (no HTTP specifics).
 * Later, if more delivery protocols are needed (CLI, messaging, etc.),
 * introduce a presenter port and add protocol-specific adapters that implement it.
 */
import type { GetUserByIdOutput } from '../../types/GetUserByIdOutput'
import type { GetUserByIdResponse } from './GetUserByIdResponse'

export class GetUserByIdPresenter {
  present(output: GetUserByIdOutput): GetUserByIdResponse {
    return output
  }
}
