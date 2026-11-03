/**
 * Application entry for loading one user by id.
 * Throws AppError(404) when the user does not exist.
 */
import { AppError } from '../../../../shared/http/errors'
import type { UserRepo } from '../../ports/UserRepo'
import type { GetUserByIdInput } from './types/GetUserByIdInput'
import type { GetUserByIdOutput } from './types/GetUserByIdOutput'

export class GetUserByIdUseCase {
  constructor(private readonly userRepo: UserRepo) {}

  async execute(input: GetUserByIdInput): Promise<GetUserByIdOutput> {
    const user = await this.userRepo.findById(input.id)

    if (!user) {
      throw new AppError('User not found', 404)
    }

    return user
  }
}
