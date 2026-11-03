/**
 * Maps use-case output → FetchUsersResponse (no HTTP specifics).
 * Later, if more delivery protocols are needed (CLI, messaging, etc.),
 * introduce a presenter port and add protocol-specific adapters that implement it.
 */
import type { FetchUsersOutput } from '../../types/FetchUsersOutput'
import type { FetchUsersResponse } from './FetchUsersResponse'

export class FetchUsersPresenter {
  present(output: FetchUsersOutput): FetchUsersResponse {
    return output
  }
}
