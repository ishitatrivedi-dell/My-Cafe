export const JWT_ISSUER = 'my-cafe-api'

export function getJwtConfig() {
  const secret = process.env.JWT_SECRET
  const expiresIn = process.env.JWT_EXPIRES_IN ?? '1d'

  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error('JWT_SECRET must contain at least 32 bytes.')
  }

  if (!/^\d+(ms|s|m|h|d|w|y)$/.test(expiresIn)) {
    throw new Error('JWT_EXPIRES_IN must be a duration such as 15m or 1d.')
  }

  return { secret, expiresIn }
}
