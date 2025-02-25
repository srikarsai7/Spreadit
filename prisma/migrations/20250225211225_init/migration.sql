/*
  Warnings:

  - You are about to drop the column `userId` on the `board` table. All the data in the column will be lost.
  - Added the required column `authourId` to the `board` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "board" DROP CONSTRAINT "board_userId_fkey";

-- AlterTable
ALTER TABLE "board" DROP COLUMN "userId",
ADD COLUMN     "authourId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "post" ADD COLUMN     "sessionId" TEXT;

-- CreateTable
CREATE TABLE "_BoardToPost" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_BoardToPost_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BoardToPost_B_index" ON "_BoardToPost"("B");

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "session"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "board" ADD CONSTRAINT "board_authourId_fkey" FOREIGN KEY ("authourId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoardToPost" ADD CONSTRAINT "_BoardToPost_A_fkey" FOREIGN KEY ("A") REFERENCES "board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoardToPost" ADD CONSTRAINT "_BoardToPost_B_fkey" FOREIGN KEY ("B") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;
