/**
 * Application entry for listing users.
 * Depends on UserRepo only — no Express or Sequelize types.
 */
import type { UserRepo } from '../../ports/UserRepo'
import type { FetchUsersInput } from './types/FetchUsersInput'
import type { FetchUsersOutput } from './types/FetchUsersOutput'

export class FetchUsersUseCase {
  constructor(private readonly userRepo: UserRepo) {}

  execute(input: FetchUsersInput): Promise<FetchUsersOutput> {
    return this.userRepo.fetch(input)
  }
}
