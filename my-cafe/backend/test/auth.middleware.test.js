import assert from 'node:assert/strict'
import test from 'node:test'
import jwt from 'jsonwebtoken'
import { authenticate } from '../src/middleware/auth.middleware.js'
import { requireRole } from '../src/middleware/role.middleware.js'

process.env.JWT_SECRET = 'test-secret-with-more-than-thirty-two-bytes'

function runMiddleware(middleware, request) {
  return new Promise((resolve) => {
    middleware(request, {}, (error) => resolve({ error, user: request.user }))
  })
}

test('authentication middleware attaches the verified user ID and role', async () => {
  const token = jwt.sign(
    { role: 'CUSTOMER' },
    process.env.JWT_SECRET,
    { subject: 'user-test-id', issuer: 'my-cafe-api', expiresIn: '1m' },
  )
  const request = { get: () => `Bearer ${token}` }
  const result = await runMiddleware(authenticate, request)

  assert.equal(result.error, undefined)
  assert.deepEqual(result.user, { id: 'user-test-id', role: 'CUSTOMER' })
})

test('authentication middleware rejects expired tokens', async () => {
  const token = jwt.sign(
    { role: 'CUSTOMER' },
    process.env.JWT_SECRET,
    { subject: 'user-test-id', issuer: 'my-cafe-api', expiresIn: '-1s' },
  )
  const request = { get: () => `Bearer ${token}` }
  const result = await runMiddleware(authenticate, request)

  assert.equal(result.error.status, 401)
  assert.equal(result.error.code, 'INVALID_TOKEN')
})

test('role middleware denies customers access to admin-only operations', async () => {
  const request = { user: { id: 'user-test-id', role: 'CUSTOMER' } }
  const result = await runMiddleware(requireRole('ADMIN'), request)

  assert.equal(result.error.status, 403)
  assert.equal(result.error.code, 'FORBIDDEN')
})
