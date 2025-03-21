import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import PostGrid from "@/components/post-grid";
import PollGrid from "@/components/poll-grid";
import Navbar from "@/components/navbar";
import { headers } from "next/headers";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { search?: string; tags?: string; sortBy?: string };
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return (
      <div className="mt-20 text-center text-xl font-medium">
        Not authenticated
      </div>
    );
  }

  const { search, tags: tagQuery, sortBy: sort } = await searchParams;
  const searchQuery = (search as string) || "";
  const tags = tagQuery ? (tagQuery as string).split(",") : [];
  const sortBy = (sort as string) || "trending";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
      AND: tags.map((tag) => ({
        postTags: {
          some: {
            tag: {
              name: {
                equals: tag.trim(),
                mode: "insensitive",
              },
            },
          },
        },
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
    include: {
      ratings: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  const polls = await prisma.poll.findMany({
    include: {
      author: {
        select: {
          username: true,
          image: true,
        },
      },
      options: {
        select: {
          id: true,
          optionText: true,
          votes: {
            select: {
              userId: true,
            },
          },
        },
      },
    },
  });

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const processedPosts = posts.map((post) => {
    const totalRating = post.ratings.reduce(
      (sum, rating) => sum + rating.rating,
      0
    );
    const ratingCount = post.ratings.length;
    const avgRating = ratingCount > 0 ? totalRating / ratingCount : 0;

    const recentRatings = post.ratings.filter(
      (rating) => new Date(rating.createdAt) >= oneWeekAgo
    );

    const ratingGain = recentRatings.reduce(
      (sum, rating) => sum + rating.rating,
      0
    );

    return {
      ...post,
      avgRating,
      ratingCount,
      ratingGain,
    };
  });

  let sortedPosts;
  if (sortBy === "trending") {
    sortedPosts = processedPosts.sort((a, b) => {
      if (b.ratingGain !== a.ratingGain) {
        return b.ratingGain - a.ratingGain;
      }
      return b.avgRating - a.avgRating;
    });
  } else if (sortBy === "highest-rating") {
    sortedPosts = processedPosts.sort((a, b) => {
      if (b.avgRating !== a.avgRating) {
        return b.avgRating - a.avgRating;
      }
      return b.ratingCount - a.ratingCount;
    });
  } else {
    sortedPosts = processedPosts.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return (
    <>
      <Navbar showSearch={true} />
      <div className="container mx-auto pt-20 px-4">
        <div className="flex justify-between items-center mb-6 mt-4">
          <h1 className="text-2xl font-bold">Posts</h1>

          {/* Display active filters if any */}
          {(searchQuery || tags.length > 0 || sortBy !== "trending") && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Active filters: </span>
              {searchQuery && (
                <span className="mr-2">Search: &quot;{searchQuery}&quot;</span>
              )}
              {tags.length > 0 && (
                <span className="mr-2">
                  Tags: {tags.map((tag) => `#${tag}`).join(", ")}
                </span>
              )}
              {sortBy !== "trending" && (
                <span>
                  Sort:{" "}
                  {sortBy === "highest-rating"
                    ? "Highest Rating"
                    : sortBy === "recent"
                    ? "Most Recent"
                    : sortBy}
                </span>
              )}
            </div>
          )}
        </div>

        {sortedPosts.length > 0 ? (
          <PostGrid posts={sortedPosts} />
        ) : (
          <div className="text-center py-10 bg-gray-100 rounded-lg">
            {searchQuery || tags.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xl font-medium text-gray-700">
                  No posts found matching your search criteria:
                </p>
                <div className="text-gray-600">
                  {searchQuery && <p>Text: &quot;{searchQuery}&quot;</p>}
                  {tags.length > 0 && (
                    <p>Tags: {tags.map((tag) => `#${tag}`).join(", ")}</p>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xl text-gray-700">No posts available</p>
            )}
          </div>
        )}
        {/* Polls Section */}
        <div className="mt-12">
          <h1 className="text-2xl font-bold mb-6">Polls</h1>
          {polls.length > 0 ? (
            <PollGrid polls={polls} />
          ) : (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              <p className="text-xl text-gray-700">No polls available</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
