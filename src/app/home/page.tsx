import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import PostGrid from "@/components/post-grid";
import Navbar from "@/components/navbar-search";
import { headers } from "next/headers";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { search?: string };
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return <div>Not authenticated</div>;
  }

  const searchQuery = (await searchParams).search || "";

  const posts = await prisma.post.findMany({
    where: searchQuery
      ? {
          OR: [
            { title: { contains: searchQuery.trim(), mode: "insensitive" } },
            { caption: { contains: searchQuery.trim(), mode: "insensitive" } },
            { tags: { has: searchQuery.trim() } },
            { location: { contains: searchQuery.trim(), mode: "insensitive" } },
          ],
        }
      : {},
    orderBy: {
      createdAt: "desc",
    },
    include: {
      ratings: true,
    },
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black">
        <div className="max-w-6xl mx-auto px-4 pt-20">
          {posts.length > 0 ? (
            <PostGrid posts={posts} />
          ) : (
            <div className="text-white text-center text-2xl py-10">
              {searchQuery
                ? `No posts found matching "${searchQuery}"`
                : "No posts available"}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
