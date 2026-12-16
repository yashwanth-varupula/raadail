import type { NextFunction, Request, Response } from 'express'

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({
    success: false,
    error: 'NOT_FOUND',
    message: 'Requested API route does not exist.',
  })
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (
    err instanceof SyntaxError &&
    'status' in err &&
    (err as { status?: number }).status === 400
  ) {
    res.status(400).json({
      success: false,
      error: 'INVALID_JSON',
      message: 'Malformed JSON request body.',
    })
    return
  }

  if (err instanceof Error && err.message === 'CORS_ORIGIN_BLOCKED') {
    res.status(403).json({
      success: false,
      error: 'ORIGIN_NOT_ALLOWED',
      message: 'Origin is not permitted by CORS policy.',
    })
    return
  }

  console.error('[server error]', err instanceof Error ? err.message : err)

  res.status(500).json({
    success: false,
    error: 'INTERNAL_SERVER_ERROR',
    message:
      'An unexpected server error occurred. Please try again shortly or email contact@raadail.com.',
  })
}
