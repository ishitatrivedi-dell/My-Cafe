import { prisma } from '../src/config/database.js'

const cuisines = [
  { name: 'Desi', slug: 'desi' },
  { name: 'Multicuisine', slug: 'multicuisine' },
]

const subCuisines = [
  { name: 'North Indian', slug: 'north-indian', cuisineSlug: 'desi' },
  { name: 'South Indian', slug: 'south-indian', cuisineSlug: 'desi' },
]

const mealPeriods = [
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Lunch', slug: 'lunch' },
  { name: 'Dinner', slug: 'dinner' },
]

const menuItems = [
  {
    id: 'seed-north-aloo-paratha',
    name: 'Aloo Paratha',
    description: 'Whole-wheat flatbread stuffed with spiced potato, served with yogurt.',
    price: '110.00',
    subCuisineSlug: 'north-indian',
    mealPeriodSlugs: ['breakfast'],
  },
  {
    id: 'seed-north-chana-masala',
    name: 'Chana Masala',
    description: 'Slow-cooked chickpeas with tomato, ginger, and warming spices.',
    price: '160.00',
    subCuisineSlug: 'north-indian',
    mealPeriodSlugs: ['lunch', 'dinner'],
  },
  {
    id: 'seed-south-idli-sambar',
    name: 'Idli with Sambar',
    description: 'Steamed rice cakes served with lentil and vegetable sambar.',
    price: '100.00',
    subCuisineSlug: 'south-indian',
    mealPeriodSlugs: ['breakfast'],
  },
  {
    id: 'seed-south-lemon-rice',
    name: 'Lemon Rice',
    description: 'Rice tempered with lemon, curry leaves, mustard seeds, and peanuts.',
    price: '130.00',
    subCuisineSlug: 'south-indian',
    mealPeriodSlugs: ['lunch', 'dinner'],
  },
]

async function seed() {
  const cuisineIds = new Map()
  for (const cuisine of cuisines) {
    const savedCuisine = await prisma.cuisine.upsert({
      where: { slug: cuisine.slug },
      update: { name: cuisine.name },
      create: cuisine,
    })
    cuisineIds.set(cuisine.slug, savedCuisine.id)
  }

  const subCuisineIds = new Map()
  for (const subCuisine of subCuisines) {
    const savedSubCuisine = await prisma.subCuisine.upsert({
      where: { slug: subCuisine.slug },
      update: {
        name: subCuisine.name,
        cuisineId: cuisineIds.get(subCuisine.cuisineSlug),
      },
      create: {
        name: subCuisine.name,
        slug: subCuisine.slug,
        cuisineId: cuisineIds.get(subCuisine.cuisineSlug),
      },
    })
    subCuisineIds.set(subCuisine.slug, savedSubCuisine.id)
  }

  const mealPeriodIds = new Map()
  for (const mealPeriod of mealPeriods) {
    const savedMealPeriod = await prisma.mealPeriod.upsert({
      where: { slug: mealPeriod.slug },
      update: { name: mealPeriod.name },
      create: mealPeriod,
    })
    mealPeriodIds.set(mealPeriod.slug, savedMealPeriod.id)
  }

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: {
        name: item.name,
        description: item.description,
        price: item.price,
        subCuisineId: subCuisineIds.get(item.subCuisineSlug),
        isAvailable: true,
      },
      create: {
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        subCuisineId: subCuisineIds.get(item.subCuisineSlug),
      },
    })

    await prisma.menuItemMealPeriod.deleteMany({ where: { menuItemId: item.id } })
    await prisma.menuItemMealPeriod.createMany({
      data: item.mealPeriodSlugs.map((slug) => ({
        menuItemId: item.id,
        mealPeriodId: mealPeriodIds.get(slug),
      })),
    })
  }

  console.log('Seeded cuisines, meal periods, and four sample vegetarian menu items.')
}

try {
  await seed()
} finally {
  await prisma.$disconnect()
}
