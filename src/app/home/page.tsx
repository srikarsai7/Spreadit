import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import PostGrid from "@/components/post-grid";
import Navbar from "@/components/navbar-search";
import { headers } from "next/headers";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { search?: string; tags?: string };
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return <div>Not authenticated</div>;
  }

  const searchQuery = (await searchParams).search || "";
  const tagQuery = (await searchParams).tags || "";
  const tags = tagQuery ? tagQuery.split(",") : [];

  let whereCondition: any = {};
  const conditions = [];
  
  if (searchQuery) {
    conditions.push({
      OR: [
        { title: { contains: searchQuery.trim(), mode: "insensitive" } },
        { caption: { contains: searchQuery.trim(), mode: "insensitive" } },
        { location: { contains: searchQuery.trim(), mode: "insensitive" } },
      ],
    });
  }
  
  if (tags.length > 0) {
    conditions.push({
      AND: tags.map(tag => ({
        tags: { has: tag.trim() }
      })),
    });
  }
  
  if (conditions.length > 0) {
    whereCondition = {
      AND: conditions,
    };
  }

  const posts = await prisma.post.findMany({
    where: whereCondition,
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
              {searchQuery || tags.length > 0 ? (
                <div>
                  <p>No posts found matching your search criteria:</p>
                  <div className="text-lg mt-2">
                    {searchQuery && <p>Text: "{searchQuery}"</p>}
                    {tags.length > 0 && (
                      <p>Tags: {tags.map(tag => `#${tag}`).join(", ")}</p>
                    )}
                  </div>
                </div>
              ) : (
                "No posts available"
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}