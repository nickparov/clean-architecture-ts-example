export const SORT_BY = {
  NAME: 'name',
  REGISTRATION_DATE: 'registrationDate',
} as const

export const SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc',
} as const

export type SortByValue = (typeof SORT_BY)[keyof typeof SORT_BY]
export type SortOrderValue = (typeof SORT_ORDER)[keyof typeof SORT_ORDER]

export function flipSortOrder(sortOrder: SortOrderValue): SortOrderValue {
  return sortOrder === SORT_ORDER.ASC ? SORT_ORDER.DESC : SORT_ORDER.ASC
}
