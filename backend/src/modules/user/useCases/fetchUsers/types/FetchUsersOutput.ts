/**
 * Result of FetchUsersUseCase — paged domain users.
 */
import type { User } from '../../../../../domain/User'
import type { PagedResult } from '../../../../../shared/http/pagination'

export type FetchUsersOutput = PagedResult<User>
