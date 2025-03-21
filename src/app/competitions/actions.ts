"use server";

import prisma from "@/lib/prisma";

export async function getCompetitionByTitle(title: string) {
  const competition = await prisma.competition.findFirst({
    where: {
      title,
    },
  });

  return competition;
}

export async function getCompetitionById(id: string) {
  const competition = await prisma.competition.findFirst({
    where: {
      id,
    },
  });

  return competition;
}

export async function getPostsFromCompetitionById(id: string) {
  const competition = await prisma.competition.findFirst({
    where: {
      id,
    },
    include: {
      posts: {
        include: {
          ratings: true,
        },
      },
    },
  });

  return competition?.posts ?? [];
}

export async function getCurrentCompetitionLeaderboard(title: string) {
  const competition = await prisma.competition.findFirst({
    where: { title },
    include: {
      posts: {
        include: {
          author: {
            select: {
              username: true,
            },
          },
          ratings: {
            select: {
              rating: true,
            },
          },
        },
      },
    },
  });

  if (!competition) {
    return [];
  }

  const userPoints = new Map<string, number>();

  competition.posts.forEach((post) => {
    const ratings = post.ratings;
    const averageRating =
      ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length || 0;
    const points = averageRating * ratings.length;

    const username = post.author.username || "Unknown";
    userPoints.set(username, (userPoints.get(username) || 0) + points);
  });

  const leaderboard = Array.from(userPoints.entries())
    .map(([username, points]) => ({
      username,
      points: Math.round(points * 10) / 10,
    }))
    .sort((a, b) => b.points - a.points);

  return leaderboard;
}

export async function getPastCompetitions() {
  const competitions = await prisma.competition.findMany({
    where: {
      endDate: {
        lt: new Date(),
      },
    },
    orderBy: {
      endDate: "desc",
    },
    include: {
      winner: true,
    },
  });

  return competitions;
}

export async function getGlobalLeaderboard() {
  const competitions = await prisma.competition.findMany({
    include: {
      posts: {
        include: {
          author: {
            select: {
              username: true,
            },
          },
          ratings: {
            select: {
              rating: true,
            },
          },
        },
      },
    },
  });

  const userPoints = new Map<string, number>();

  competitions.forEach((competition) => {
    competition.posts.forEach((post) => {
      const ratings = post.ratings;
      const totalPoints = ratings.reduce((sum, r) => sum + r.rating, 0);

      const username = post.author.username || "Unknown";
      userPoints.set(username, (userPoints.get(username) || 0) + totalPoints);
    });
  });

  const leaderboard = Array.from(userPoints.entries())
    .map(([username, points]) => ({
      username,
      points: Math.round(points * 10) / 10,
    }))
    .sort((a, b) => b.points - a.points);

  return leaderboard;
}
