import React from "react";
import Navbar from "@/components/navbar";
import PostGrid from "@/components/post-grid";
import {
  getCompetitionById,
  getPostsFromCompetitionById,
} from "@/app/competitions/actions";

export default async function CompetitionPage({
  params,
}: {
  params: { competitionId: string };
}) {
  const { competitionId } = await params;
  const competition = await getCompetitionById(competitionId);
  const posts = await getPostsFromCompetitionById(competitionId);

  return (
    <>
      <Navbar />
      {posts.length > 0 && (
        <div className="container mx-auto pt-20 px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {competition?.title || "Unknown Competition"}
            </h1>
            <p className="text-gray-400">
              {competition?.description || "No details given for competition."}
            </p>
          </div>
          <PostGrid posts={posts} />
        </div>
      )}
    </>
  );
}
