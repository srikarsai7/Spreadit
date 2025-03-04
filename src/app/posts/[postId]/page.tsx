import Image from "next/image";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MoreVertical, Bookmark } from "lucide-react";
import StarRating from "@/components/star-rating";
import Navbar from "@/components/navbar";

export default async function PostPage({
  params,
}: {
  params: { postId: string };
}) {
  const { postId } = await params;

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: {
      title: true,
      imageUrl: true,
      caption: true,
      createdAt: true,
      averageRating: true,
      ratings: {
        select: {
          rating: true,
        },
      },
      author: {
        select: {
          username: true,
          image: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <div className="pt-20 flex justify-center min-h-screen bg-black">
        <div className="w-full max-w-md mx-auto">
          {/* Post container */}
          <Card className="bg-zinc-900 text-white rounded-xl overflow-hidden">
            {/* Tags */}
            <div className="p-4 pb-2 flex gap-2">
              <Button
                size="sm"
                className="rounded-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 h-8"
              >
                Post
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-4 py-1 h-8"
              >
                Burger
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 h-8"
              >
                In-N-Out
              </Button>
            </div>

            {/* Post header */}
            <div className="px-4 pb-2 flex justify-between items-center">
              <h2 className="text-xl font-bold">{post.title}</h2>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white"
                >
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Post image */}
            <div className="relative">
              <Image
                src={post.imageUrl}
                alt="Cheeseburger"
                width={500}
                height={400}
                className="w-full aspect-square object-cover"
              />
            </div>

            {/* Caption */}
            <div className="p-4 text-gray-400">{post.caption}</div>

            {/* Rating */}
            <div className="px-4 pb-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">★</span>
                <span className="text-xl font-bold">
                  {post.averageRating || "N/A"}
                </span>
                <span className="text-gray-400 text-sm">
                  {post.ratings.length} total ratings
                </span>
              </div>
              <Button variant="ghost" size="icon" className="text-white">
                <Bookmark className="h-5 w-5" />
              </Button>
            </div>

            {/* Your rating - Interactive */}
            <div className="px-4 pb-4 flex items-center gap-2">
              <span className="text-gray-400">Your rating:</span>
              <StarRating />
            </div>

            {/* Comments */}
            <div className="border-t border-zinc-800 mt-2">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar className="w-8 h-8 bg-zinc-700">
                    <div className="w-full h-full rounded-full bg-zinc-600"></div>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex flex-col">
                      <span className="text-gray-400">username</span>
                      <p className="mt-1">Nice</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
