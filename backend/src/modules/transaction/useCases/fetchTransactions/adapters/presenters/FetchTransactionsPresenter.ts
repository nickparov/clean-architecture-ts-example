/**
 * Maps use-case output → FetchTransactionsResponse (no HTTP specifics).
 * Later, if more delivery protocols are needed (CLI, messaging, etc.),
 * introduce a presenter port and add protocol-specific adapters that implement it.
 */
import type { FetchTransactionsOutput } from '../../types/FetchTransactionsOutput'
import type { FetchTransactionsResponse } from './FetchTransactionsResponse'

export class FetchTransactionsPresenter {
  present(output: FetchTransactionsOutput): FetchTransactionsResponse {
    return output
  }
}
