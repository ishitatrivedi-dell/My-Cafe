-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'ADMIN');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'CUSTOMER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cuisine" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Cuisine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SubCuisine" (
    "id" TEXT NOT NULL,
    "cuisineId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "SubCuisine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MealPeriod" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "MealPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MenuItem" (
    "id" TEXT NOT NULL,
    "subCuisineId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "image" TEXT,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MenuItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MenuItemMealPeriod" (
    "menuItemId" TEXT NOT NULL,
    "mealPeriodId" TEXT NOT NULL,

    CONSTRAINT "MenuItemMealPeriod_pkey" PRIMARY KEY ("menuItemId","mealPeriodId")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Cuisine_slug_key" ON "Cuisine"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "SubCuisine_slug_key" ON "SubCuisine"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "SubCuisine_cuisineId_name_key" ON "SubCuisine"("cuisineId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "MealPeriod_slug_key" ON "MealPeriod"("slug");

-- CreateIndex
CREATE INDEX "MenuItem_subCuisineId_isAvailable_idx" ON "MenuItem"("subCuisineId", "isAvailable");

-- CreateIndex
CREATE INDEX "MenuItemMealPeriod_mealPeriodId_idx" ON "MenuItemMealPeriod"("mealPeriodId");

-- AddForeignKey
ALTER TABLE "SubCuisine" ADD CONSTRAINT "SubCuisine_cuisineId_fkey" FOREIGN KEY ("cuisineId") REFERENCES "Cuisine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MenuItem" ADD CONSTRAINT "MenuItem_subCuisineId_fkey" FOREIGN KEY ("subCuisineId") REFERENCES "SubCuisine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MenuItemMealPeriod" ADD CONSTRAINT "MenuItemMealPeriod_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MenuItemMealPeriod" ADD CONSTRAINT "MenuItemMealPeriod_mealPeriodId_fkey" FOREIGN KEY ("mealPeriodId") REFERENCES "MealPeriod"("id") ON DELETE CASCADE ON UPDATE CASCADE;
