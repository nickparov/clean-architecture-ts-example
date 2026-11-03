/**
 * User module composition root.
 * Wires SqliteUserRepo into use cases and mounts HTTP routes for both slices.
 */
import { SqliteUserRepo } from './adapters/SqliteUserRepo'
import {
  FetchUsersController,
  FetchUsersPresenter,
  FetchUsersUseCase,
} from './useCases/fetchUsers'
import {
  GetUserByIdController,
  GetUserByIdPresenter,
  GetUserByIdUseCase,
} from './useCases/getUserById'
import { createUserRoutes } from './http/createUserRoutes'

export function createUserModule() {
  // One shared persistence adapter for all user use cases
  const userRepo = new SqliteUserRepo()

  // fetchUsers slice
  const fetchUsersUseCase = new FetchUsersUseCase(userRepo)
  const fetchUsersController = new FetchUsersController()
  const fetchUsersPresenter = new FetchUsersPresenter()

  // getUserById slice
  const getUserByIdUseCase = new GetUserByIdUseCase(userRepo)
  const getUserByIdController = new GetUserByIdController()
  const getUserByIdPresenter = new GetUserByIdPresenter()

  const routes = createUserRoutes({
    fetchUsersUseCase,
    fetchUsersController,
    fetchUsersPresenter,
    getUserByIdUseCase,
    getUserByIdController,
    getUserByIdPresenter,
  })

  return { routes }
}
