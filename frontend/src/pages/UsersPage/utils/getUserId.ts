import type { User } from '../../../domain/User'

export function getUserId(user: User): string {
  return user.id
}
