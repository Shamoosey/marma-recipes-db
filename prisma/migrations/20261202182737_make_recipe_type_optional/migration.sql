/*
  Warnings:

  - You are about to drop the column `description` on the `RecipeType` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Recipe" DROP CONSTRAINT "Recipe_recipeTypeId_fkey";

-- AlterTable
ALTER TABLE "Recipe" ALTER COLUMN "recipeTypeId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "RecipeType" DROP COLUMN "description";

-- AddForeignKey
ALTER TABLE "Recipe" ADD CONSTRAINT "Recipe_recipeTypeId_fkey" FOREIGN KEY ("recipeTypeId") REFERENCES "RecipeType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
