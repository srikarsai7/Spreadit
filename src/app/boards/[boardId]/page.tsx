import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import PostGrid from "@/components/post-grid";
import Navbar from "@/components/navbar";

export default async function BoardPage({
  params,
}: {
  params: { boardId: string };
}) {
  const boardId = params.boardId;

  const board = await prisma.board.findUnique({
    where: { id: boardId },
    include: {
      posts: {
        include: {
          ratings: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!board) {
    return notFound();
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black">
        <div className="max-w-6xl mx-auto px-4 pt-20">
          <h1 className="text-white text-3xl font-bold mb-6">{board.name}</h1>
          {board.posts.length > 0 ? (
            <PostGrid posts={board.posts} />
          ) : (
            <div className="text-white text-center text-2xl py-10">
              No posts available in this board.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
