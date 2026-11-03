export const USER_LOOKUP_STATUS = {
  LOADING: 'loading',
  FOUND: 'found',
  NOT_FOUND: 'notFound',
} as const

export type UserLookupStatus =
  (typeof USER_LOOKUP_STATUS)[keyof typeof USER_LOOKUP_STATUS]
