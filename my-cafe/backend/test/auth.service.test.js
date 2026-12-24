import assert from 'node:assert/strict'
import test from 'node:test'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {
  authenticateUser,
  getCurrentUser,
  registerCustomer,
} from '../src/modules/auth/auth.service.js'

process.env.JWT_SECRET = 'test-secret-with-more-than-thirty-two-bytes'

function createFakePrisma(initialUser = null) {
  let storedUser = initialUser

  return {
    user: {
      findUnique: async ({ where, select }) => {
        const foundUser = where.id
          ? storedUser?.id === where.id ? storedUser : null
          : storedUser?.email === where.email ? storedUser : null

        if (!foundUser || !select) return foundUser

        return Object.fromEntries(Object.keys(select).map((field) => [field, foundUser[field]]))
      },
      create: async ({ data, select }) => {
        if (storedUser?.email === data.email) {
          const error = new Error('Unique constraint failed.')
          error.code = 'P2002'
          throw error
        }

        storedUser = {
          id: 'user-test-id',
          role: 'CUSTOMER',
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        }

        return Object.fromEntries(Object.keys(select).map((field) => [field, storedUser[field]]))
      },
    },
    getStoredUser: () => storedUser,
  }
}

test('registration hashes passwords, assigns CUSTOMER, and omits the hash from its response', async () => {
  const prisma = createFakePrisma()
  const result = await registerCustomer(prisma, {
    name: 'Cafe Customer',
    email: '  CUSTOMER@EXAMPLE.COM ',
    password: 'a-strong-test-password',
    role: 'ADMIN',
  })

  assert.equal(result.user.email, 'customer@example.com')
  assert.equal(result.user.role, 'CUSTOMER')
  assert.equal('passwordHash' in result.user, false)
  assert.equal(await bcrypt.compare('a-strong-test-password', prisma.getStoredUser().passwordHash), true)
  assert.equal(jwt.verify(result.token, process.env.JWT_SECRET).sub, result.user.id)
})

test('registration rejects duplicate email addresses', async () => {
  const prisma = createFakePrisma({
    id: 'existing-id',
    email: 'customer@example.com',
  })

  await assert.rejects(
    registerCustomer(prisma, {
      name: 'Cafe Customer',
      email: 'CUSTOMER@example.com',
      password: 'a-strong-test-password',
    }),
    (error) => error.status === 409 && error.code === 'EMAIL_ALREADY_REGISTERED',
  )
})

test('login rejects an incorrect password with a generic credentials error', async () => {
  const prisma = createFakePrisma({
    id: 'user-test-id',
    name: 'Cafe Customer',
    email: 'customer@example.com',
    role: 'CUSTOMER',
    passwordHash: await bcrypt.hash('correct-test-password', 4),
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  await assert.rejects(
    authenticateUser(prisma, {
      email: 'customer@example.com',
      password: 'incorrect-test-password',
    }),
    (error) => error.status === 401 && error.code === 'INVALID_CREDENTIALS',
  )
})

test('current-user lookup returns only public user fields', async () => {
  const prisma = createFakePrisma({
    id: 'user-test-id',
    name: 'Cafe Customer',
    email: 'customer@example.com',
    role: 'CUSTOMER',
    passwordHash: 'never-return-this',
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const user = await getCurrentUser(prisma, 'user-test-id')

  assert.equal(user.id, 'user-test-id')
  assert.equal('passwordHash' in user, false)
})
