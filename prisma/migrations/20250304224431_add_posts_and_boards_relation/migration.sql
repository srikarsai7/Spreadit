-- CreateTable
CREATE TABLE "_BoardToPost" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_BoardToPost_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BoardToPost_B_index" ON "_BoardToPost"("B");

-- AddForeignKey
ALTER TABLE "_BoardToPost" ADD CONSTRAINT "_BoardToPost_A_fkey" FOREIGN KEY ("A") REFERENCES "board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoardToPost" ADD CONSTRAINT "_BoardToPost_B_fkey" FOREIGN KEY ("B") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;
