/**
 * Express routes for the user module.
 * Each handler: request → toInput → use case → presenter → JSON.
 */
import { Router, type NextFunction, type Request, type Response } from 'express'
import { forwardError } from '../../../shared/http/errors'
import { asOptionalString, asRouteParam } from '../../../shared/http/requestParams'
import type {
  FetchUsersController,
  FetchUsersPresenter,
  FetchUsersUseCase,
} from '../useCases/fetchUsers'
import type {
  GetUserByIdController,
  GetUserByIdPresenter,
  GetUserByIdUseCase,
} from '../useCases/getUserById'

type CreateUserRoutesDeps = {
  fetchUsersUseCase: FetchUsersUseCase
  fetchUsersController: FetchUsersController
  fetchUsersPresenter: FetchUsersPresenter
  getUserByIdUseCase: GetUserByIdUseCase
  getUserByIdController: GetUserByIdController
  getUserByIdPresenter: GetUserByIdPresenter
}

export function createUserRoutes(deps: CreateUserRoutesDeps): Router {
  const router = Router()

  // GET /api/users — paginated + sorted list
  router.get('/', async (request: Request, response: Response, next: NextFunction) => {
    try {
      const input = deps.fetchUsersController.toInput({
        limit: asOptionalString(request.query.limit),
        offset: asOptionalString(request.query.offset),
        sortBy: asOptionalString(request.query.sortBy),
        sortOrder: asOptionalString(request.query.sortOrder),
      })
      const output = await deps.fetchUsersUseCase.execute(input)
      response.json(deps.fetchUsersPresenter.present(output))
    } catch (error) {
      forwardError(error, next)
    }
  })

  // GET /api/users/:id — single user or 404
  router.get('/:id', async (request: Request, response: Response, next: NextFunction) => {
    try {
      const input = deps.getUserByIdController.toInput({
        id: asRouteParam(request.params.id),
      })
      const output = await deps.getUserByIdUseCase.execute(input)
      response.json(deps.getUserByIdPresenter.present(output))
    } catch (error) {
      forwardError(error, next)
    }
  })

  return router
}
