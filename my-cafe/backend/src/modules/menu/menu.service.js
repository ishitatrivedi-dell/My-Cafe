import { ApiError } from '../../middleware/error.middleware.js'

const cuisineFields = { id: true, name: true, slug: true }
const subCuisineFields = { id: true, name: true, slug: true }
const mealPeriodFields = { id: true, name: true, slug: true }

function notFound(code, message) {
  return new ApiError(404, code, message)
}

function uniqueMealPeriods(menuItems) {
  const mealPeriods = new Map()

  for (const menuItem of menuItems) {
    for (const association of menuItem.mealPeriods) {
      mealPeriods.set(association.mealPeriod.id, association.mealPeriod)
    }
  }

  return [...mealPeriods.values()].sort((first, second) => first.name.localeCompare(second.name))
}

export async function listCuisines(prisma) {
  return prisma.cuisine.findMany({
    select: cuisineFields,
    orderBy: { name: 'asc' },
  })
}

export async function getCuisineBySlug(prisma, slug) {
  const cuisine = await prisma.cuisine.findUnique({
    where: { slug },
    select: {
      ...cuisineFields,
      subCuisines: {
        select: subCuisineFields,
        orderBy: { name: 'asc' },
      },
    },
  })

  if (!cuisine) {
    throw notFound('CUISINE_NOT_FOUND', 'The requested cuisine was not found.')
  }

  return cuisine
}

export async function getSubCuisineBySlug(prisma, slug) {
  const subCuisine = await prisma.subCuisine.findUnique({
    where: { slug },
    select: {
      ...subCuisineFields,
      cuisine: { select: cuisineFields },
      menuItems: {
        where: { isAvailable: true },
        select: {
          mealPeriods: {
            select: { mealPeriod: { select: mealPeriodFields } },
          },
        },
      },
    },
  })

  if (!subCuisine) {
    throw notFound('SUB_CUISINE_NOT_FOUND', 'The requested sub-cuisine was not found.')
  }

  const { menuItems, ...details } = subCuisine
  return { ...details, mealPeriods: uniqueMealPeriods(menuItems) }
}

export async function listSubCuisineItems(prisma, slug, mealPeriodSlug, categorySlug) {
  const subCuisine = await prisma.subCuisine.findUnique({
    where: { slug },
    select: { id: true },
  })

  if (!subCuisine) {
    throw notFound('SUB_CUISINE_NOT_FOUND', 'The requested sub-cuisine was not found.')
  }

  let mealPeriodId
  if (mealPeriodSlug) {
    const mealPeriod = await prisma.mealPeriod.findUnique({
      where: { slug: mealPeriodSlug },
      select: { id: true },
    })

    if (!mealPeriod) {
      throw notFound('MEAL_PERIOD_NOT_FOUND', 'The requested meal period was not found.')
    }

    mealPeriodId = mealPeriod.id
  }

  const items = await prisma.menuItem.findMany({
    where: {
      subCuisineId: subCuisine.id,
      isAvailable: true,
      ...(mealPeriodId ? { mealPeriods: { some: { mealPeriodId } } } : {}),
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      mealPeriods: {
        select: { mealPeriod: { select: mealPeriodFields } },
      },
    },
    orderBy: { name: 'asc' },
  })

  return items.map(({ mealPeriods, ...item }) => ({
    ...item,
    mealPeriods: mealPeriods.map(({ mealPeriod }) => mealPeriod)
      .sort((first, second) => first.name.localeCompare(second.name)),
  }))
}

export async function getMenuItemById(prisma, id) {
  const item = await prisma.menuItem.findUnique({
    where: { id },
    include: {
      subCuisine: {
        select: {
          ...subCuisineFields,
          cuisine: { select: cuisineFields },
        },
      },
      mealPeriods: {
        select: { mealPeriod: { select: mealPeriodFields } },
      },
    },
  })

  if (!item || !item.isAvailable) {
    throw notFound('MENU_ITEM_NOT_FOUND', 'The requested menu item was not found.')
  }

  const { mealPeriods, ...details } = item
  return {
    ...details,
    mealPeriods: mealPeriods.map(({ mealPeriod }) => mealPeriod)
      .sort((first, second) => first.name.localeCompare(second.name)),
  }
}
