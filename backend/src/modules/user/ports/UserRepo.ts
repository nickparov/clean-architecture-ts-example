/**
 * Driven port for user persistence.
 * Use cases depend on this interface — not on Sequelize or SqliteUserRepo.
 */
import type { User } from '../../../domain/User'
import type { FetchUsersInput } from '../useCases/fetchUsers/types/FetchUsersInput'
import type { FetchUsersOutput } from '../useCases/fetchUsers/types/FetchUsersOutput'

export interface UserRepo {
  fetch(query: FetchUsersInput): Promise<FetchUsersOutput>
  findById(id: string): Promise<User | null>
}
