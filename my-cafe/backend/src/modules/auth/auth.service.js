import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { getJwtConfig, JWT_ISSUER } from '../../config/jwt.js'
import { ApiError } from '../../middleware/error.middleware.js'


const passwordRounds = 12

const publicUserFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
}

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function createAuthResponse(user, jwtConfig = getJwtConfig()) {
  const token = jwt.sign(
    { role: user.role },
    jwtConfig.secret,
    { subject: user.id, issuer: JWT_ISSUER, expiresIn: jwtConfig.expiresIn },
  )

  return { user, token }
}

function toPublicUser(user) {
  return Object.fromEntries(
    Object.keys(publicUserFields).map((field) => [field, user[field]]),
  )
}

function isUniqueConstraintError(error) {
  return error?.code === 'P2002'
}

function emailAlreadyRegisteredError() {
  return new ApiError(409, 'EMAIL_ALREADY_REGISTERED', 'An account with this email already exists.')
}

export async function registerCustomer(prisma, { name, email, password }) {
  const jwtConfig = getJwtConfig()
  const normalizedEmail = normalizeEmail(email)
  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  })

  if (existingUser) {
    throw emailAlreadyRegisteredError()
  }

  const passwordHash = await bcrypt.hash(password, passwordRounds)

  try {
    const user = await prisma.user.create({
      data: { name: name.trim(), email: normalizedEmail, passwordHash },
      select: publicUserFields,
    })

    return createAuthResponse(user, jwtConfig)
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      throw emailAlreadyRegisteredError()
    }

    throw error
  }
}

export async function authenticateUser(prisma, { email, password }) {
  const jwtConfig = getJwtConfig()

  const user = await prisma.user.findUnique({
    where: { email: normalizeEmail(email) },
    select: { ...publicUserFields, passwordHash: true },
  })

  console.log('Login diagnostics:', {
    emailFound: Boolean(user),
    hashExists: Boolean(user?.passwordHash),
    hashFormatValid: /^\$2[aby]\$\d{2}\$/.test(user?.passwordHash ?? ''),
  })

  if (!user || !user.passwordHash) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.')
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)

  console.log('Password matches:', passwordMatches)

  if (!passwordMatches) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.')
  }

  return createAuthResponse(toPublicUser(user), jwtConfig)
}

export async function getCurrentUser(prisma, userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserFields,
  })

  if (!user) {
    throw new ApiError(401, 'INVALID_TOKEN', 'The account for this token no longer exists.')
  }

  return user
}
