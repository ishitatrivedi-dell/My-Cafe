import { ZodError } from 'zod'

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export function errorMiddleware(error, _request, response, next) {
  if (response.headersSent) {
    return next(error)
  }

  if (error instanceof ZodError) {
    return response.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed.',
        details: error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      },
    })
  }

  if (error?.type === 'entity.parse.failed') {
    return response.status(400).json({
      success: false,
      error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON.' },
    })
  }

  if (error?.type === 'entity.too.large') {
    return response.status(413).json({
      success: false,
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large.' },
    })
  }

  if (error instanceof ApiError) {
    return response.status(error.status).json({
      success: false,
      error: { code: error.code, message: error.message },
    })
  }

  console.error(error)
  return response.status(500).json({
    success: false,
    error: { code: 'INTERNAL_SERVER_ERROR', message: 'An unexpected error occurred.' },
  })
}
