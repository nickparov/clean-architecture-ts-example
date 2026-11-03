/**
 * Validated input for FetchTransactionsUseCase.
 */
export type FetchTransactionsInput = {
  userId: string
  limit: number
  offset: number
}
