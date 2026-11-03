import type { NextFunction, Request, Response } from 'express'

export class AppError extends Error {
  readonly statusCode: number

  constructor(message: string, statusCode = 400) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
  }
}

export function errorMiddleware(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
): void {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({ error: error.message })
    return
  }

  console.error(error)
  response.status(500).json({ error: 'Internal server error' })
}

/** Wrap plain Errors as AppError(400); pass AppError through unchanged. */
export function forwardError(error: unknown, next: NextFunction): void {
  if (error instanceof Error && !(error instanceof AppError)) {
    next(new AppError(error.message, 400))
    return
  }

  next(error)
}
