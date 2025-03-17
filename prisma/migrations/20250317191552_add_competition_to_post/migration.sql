-- AlterTable
ALTER TABLE "post" ADD COLUMN     "competitionId" TEXT;

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_competitionId_fkey" FOREIGN KEY ("competitionId") REFERENCES "competition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
