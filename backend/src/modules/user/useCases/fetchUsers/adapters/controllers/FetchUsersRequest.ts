/**
 * Raw inbound query strings before validation (from Express query).
 */
export type FetchUsersRequest = {
  limit?: string
  offset?: string
  sortBy?: string
  sortOrder?: string
}
