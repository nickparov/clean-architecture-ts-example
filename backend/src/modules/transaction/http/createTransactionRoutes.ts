/**
 * Express routes for the transaction module.
 * Handler flow: request → toInput → use case → presenter → JSON.
 */
import { Router, type NextFunction, type Request, type Response } from 'express'
import { forwardError } from '../../../shared/http/errors'
import { asOptionalString } from '../../../shared/http/requestParams'
import type {
  FetchTransactionsController,
  FetchTransactionsPresenter,
  FetchTransactionsUseCase,
} from '../useCases/fetchTransactions'

type CreateTransactionRoutesDeps = {
  fetchTransactionsUseCase: FetchTransactionsUseCase
  fetchTransactionsController: FetchTransactionsController
  fetchTransactionsPresenter: FetchTransactionsPresenter
}

export function createTransactionRoutes(deps: CreateTransactionRoutesDeps): Router {
  const router = Router()

  // GET /api/transactions?userId=… — paged transactions for one user
  router.get('/', async (request: Request, response: Response, next: NextFunction) => {
    try {
      const input = deps.fetchTransactionsController.toInput({
        userId: asOptionalString(request.query.userId),
        limit: asOptionalString(request.query.limit),
        offset: asOptionalString(request.query.offset),
      })
      const output = await deps.fetchTransactionsUseCase.execute(input)
      response.json(deps.fetchTransactionsPresenter.present(output))
    } catch (error) {
      forwardError(error, next)
    }
  })

  return router
}
