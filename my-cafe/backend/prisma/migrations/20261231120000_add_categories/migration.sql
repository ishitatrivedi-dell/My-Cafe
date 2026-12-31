CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "cuisineId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "MenuItem" ADD COLUMN "categoryId" TEXT;

CREATE UNIQUE INDEX "Category_cuisineId_slug_key" ON "Category"("cuisineId", "slug");
CREATE UNIQUE INDEX "Category_cuisineId_name_key" ON "Category"("cuisineId", "name");
CREATE INDEX "MenuItem_categoryId_isAvailable_idx" ON "MenuItem"("categoryId", "isAvailable");

ALTER TABLE "Category" ADD CONSTRAINT "Category_cuisineId_fkey"
FOREIGN KEY ("cuisineId") REFERENCES "Cuisine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "MenuItem" ADD CONSTRAINT "MenuItem_categoryId_fkey"
FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;
