import jwt from 'jsonwebtoken'
import { getJwtConfig, JWT_ISSUER } from '../config/jwt.js'
import { ApiError } from './error.middleware.js'

const validRoles = new Set(['CUSTOMER', 'ADMIN'])

export function authenticate(request, _response, next) {
  const authorization = request.get('authorization')
  const [scheme, token, ...extraParts] = authorization?.trim().split(/\s+/) ?? []

  if (scheme !== 'Bearer' || !token || extraParts.length > 0) {
    return next(new ApiError(401, 'AUTHENTICATION_REQUIRED', 'A valid bearer token is required.'))
  }

  const { secret } = getJwtConfig()
  let payload

  try {
    payload = jwt.verify(token, secret, { issuer: JWT_ISSUER })
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new ApiError(401, 'INVALID_TOKEN', 'The authentication token is invalid or expired.'))
    }

    return next(error)
  }

  if (
    typeof payload === 'string' ||
    typeof payload.sub !== 'string' ||
    !validRoles.has(payload.role)
  ) {
    return next(new ApiError(401, 'INVALID_TOKEN', 'The authentication token is invalid or expired.'))
  }

  request.user = { id: payload.sub, role: payload.role }
  return next()
}
