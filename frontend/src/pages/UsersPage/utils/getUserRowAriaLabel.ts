import type { User } from '../../../domain/User'

export function getUserRowAriaLabel(user: User): string {
  return `View transactions for ${user.name}`
}
