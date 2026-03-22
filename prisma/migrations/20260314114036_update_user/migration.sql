/*
  Warnings:

  - You are about to drop the column `lg_of_choice` on the `users` table. All the data in the column will be lost.
  - The `no_of_bedrooms` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "lg_of_choice",
ADD COLUMN     "lga_of_choice" VARCHAR,
DROP COLUMN "no_of_bedrooms",
ADD COLUMN     "no_of_bedrooms" INTEGER DEFAULT 0;
