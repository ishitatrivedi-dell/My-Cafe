import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getCuisineBySlug,
  getMenuItemById,
  listSubCuisineItems,
} from '../src/modules/menu/menu.service.js'

test('menu item listing filters availability and the selected meal period', async () => {
  let query
  const prisma = {
    subCuisine: { findUnique: async () => ({ id: 'north-id' }) },
    mealPeriod: { findUnique: async () => ({ id: 'breakfast-id' }) },
    menuItem: {
      findMany: async (args) => {
        query = args
        return [{
          id: 'dish-id',
          name: 'Aloo Paratha',
          mealPeriods: [{
            mealPeriod: { id: 'breakfast-id', name: 'Breakfast', slug: 'breakfast' },
          }],
        }]
      },
    },
  }

  const items = await listSubCuisineItems(prisma, 'north-indian', 'breakfast')

  assert.deepEqual(query.where, {
    subCuisineId: 'north-id',
    isAvailable: true,
    mealPeriods: { some: { mealPeriodId: 'breakfast-id' } },
  })
  assert.deepEqual(items[0].mealPeriods, [
    { id: 'breakfast-id', name: 'Breakfast', slug: 'breakfast' },
  ])
})

test('menu item listing reports unknown meal periods as not found', async () => {
  const prisma = {
    subCuisine: { findUnique: async () => ({ id: 'north-id' }) },
    mealPeriod: { findUnique: async () => null },
    menuItem: { findMany: async () => assert.fail('Items must not be queried for an unknown period.') },
  }

  await assert.rejects(
    listSubCuisineItems(prisma, 'north-indian', 'brunch'),
    (error) => error.status === 404 && error.code === 'MEAL_PERIOD_NOT_FOUND',
  )
})

test('unavailable menu items are returned as not found', async () => {
  const prisma = {
    menuItem: { findUnique: async () => ({ id: 'dish-id', isAvailable: false }) },
  }

  await assert.rejects(
    getMenuItemById(prisma, 'dish-id'),
    (error) => error.status === 404 && error.code === 'MENU_ITEM_NOT_FOUND',
  )
})

test('missing cuisines are returned as not found', async () => {
  const prisma = { cuisine: { findUnique: async () => null } }

  await assert.rejects(
    getCuisineBySlug(prisma, 'missing'),
    (error) => error.status === 404 && error.code === 'CUISINE_NOT_FOUND',
  )
})
