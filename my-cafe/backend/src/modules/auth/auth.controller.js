import { z } from 'zod'
import { prisma } from '../../config/database.js'
import { getCurrentUser, authenticateUser, registerCustomer } from './auth.service.js'

const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters long.')
  .refine((password) => Buffer.byteLength(password, 'utf8') <= 72, {
    message: 'Password must not exceed 72 UTF-8 bytes.',
  })

const emailSchema = z.string().trim().email().max(254).transform((email) => email.toLowerCase())

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  password: passwordSchema,
})

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export async function register(request, response) {
  const input = registerSchema.parse(request.body)
  const data = await registerCustomer(prisma, input)
  return response.status(201).json({ success: true, data })
}

export async function login(request, response) {
  const input = loginSchema.parse(request.body)
  const data = await authenticateUser(prisma, input)
  return response.status(200).json({ success: true, data })
}

export async function me(request, response) {
  const user = await getCurrentUser(prisma, request.user.id)
  return response.status(200).json({ success: true, data: { user } })
}
