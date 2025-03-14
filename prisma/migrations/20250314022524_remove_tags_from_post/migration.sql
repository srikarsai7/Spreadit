/*
  Warnings:

  - You are about to drop the column `tags` on the `post` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "post" DROP COLUMN "tags";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "displayUsername" TEXT,
ALTER COLUMN "emailVerified" DROP NOT NULL;
