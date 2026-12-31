import { z } from 'zod'
import { prisma } from '../../config/database.js'
import {
  getCuisineBySlug,
  getMenuItemById,
  getSubCuisineBySlug,
  listCuisines,
  listSubCuisineItems,
} from './menu.service.js'

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80)
const itemIdSchema = z.string().regex(/^[A-Za-z0-9_-]{1,64}$/)
const itemQuerySchema = z.object({
  mealPeriod: slugSchema.optional(),
  category: slugSchema.optional(),
})

export async function getCuisines(_request, response) {
  const cuisines = await listCuisines(prisma)
  return response.status(200).json({ success: true, data: { cuisines } })
}

export async function getCuisine(request, response) {
  const slug = slugSchema.parse(request.params.slug)
  const cuisine = await getCuisineBySlug(prisma, slug)
  return response.status(200).json({ success: true, data: { cuisine } })
}

export async function getSubCuisine(request, response) {
  const slug = slugSchema.parse(request.params.slug)
  const subCuisine = await getSubCuisineBySlug(prisma, slug)
  return response.status(200).json({ success: true, data: { subCuisine } })
}

export async function getSubCuisineItems(request, response) {
  const slug = slugSchema.parse(request.params.slug)
  const { mealPeriod, category } = itemQuerySchema.parse(request.query)
  const items = await listSubCuisineItems(prisma, slug, mealPeriod, category)
  return response.status(200).json({ success: true, data: { items } })
}

export async function getMenuItem(request, response) {
  const id = itemIdSchema.parse(request.params.id)
  const item = await getMenuItemById(prisma, id)
  return response.status(200).json({ success: true, data: { item } })
}
