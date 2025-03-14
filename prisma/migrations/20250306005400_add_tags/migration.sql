-- AlterTable
ALTER TABLE "post" ADD COLUMN     "restaurantId" TEXT;

-- CreateTable
CREATE TABLE "tags" (
    "tagid" TEXT NOT NULL,
    "tag" TEXT NOT NULL,

    CONSTRAINT "tags_pkey" PRIMARY KEY ("tagid")
);

-- CreateTable
CREATE TABLE "post_tags" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,

    CONSTRAINT "post_tags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "restraunts" (
    "restrauntId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,

    CONSTRAINT "restraunts_pkey" PRIMARY KEY ("restrauntId")
);

-- CreateIndex
CREATE UNIQUE INDEX "post_tags_postId_tagId_key" ON "post_tags"("postId", "tagId");

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restraunts"("restrauntId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_tags" ADD CONSTRAINT "post_tags_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_tags" ADD CONSTRAINT "post_tags_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tags"("tagid") ON DELETE CASCADE ON UPDATE CASCADE;
