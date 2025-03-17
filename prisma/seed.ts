import { PrismaClient } from "@prisma/client";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { username } from "better-auth/plugins";

const prisma = new PrismaClient();

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  plugins: [username()],
});

async function main() {
  await auth.api.signUpEmail({
    body: {
      email: "burger@example.com",
      username: "grilled_cheese_123",
      password: "grilled_cheese_123",
      name: "N/A",
    },
  });

  // TODO: Can probably create posts, comments, etc. all in this block instead
  const user = await prisma.user.update({
    where: { email: "burger@example.com" },
    data: {
      bio: "Grilled cheese enthusiast",
      image: "/grilled-cheese.jpg",
      location: "New York",
      boards: {
        create: {
          name: "Burgers",
        },
      },
    },
  });

  const burgerCompetition = await prisma.competition.create({
    data: {
      title: "Best Burger: January 2024",
      description: "January 2024 best burger competition",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-01-31"),
      winnerId: user.id,
    },
  });

  const grilledCheeseCompetition = await prisma.competition.create({
    data: {
      title: "Best Grilled Cheese: March 2025",
      description: "March 2025 best grilled cheese competition",
      startDate: new Date("2025-03-01"),
      endDate: new Date("2025-03-31"),
      winnerId: user.id,
    },
  });

  await prisma.competitionParticipant.createMany({
    data: [
      {
        userId: user.id,
        competitionId: burgerCompetition.id,
      },
      {
        userId: user.id,
        competitionId: grilledCheeseCompetition.id,
      },
    ],
  });

  await prisma.badge.createMany({
    data: [
      {
        userId: user.id,
        competitionId: burgerCompetition.id,
        name: "Burger Lover",
        iconUrl: "/hamburger.png",
        awardedAt: new Date("2024-01-31"),
      },
    ],
  });

  const post1 = await prisma.post.create({
    data: {
      authorId: user.id,
      title: "Animal style 😋",
      caption: "in-n-out yummy",
      imageUrl:
        "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLuPfPEUi9k7NKS9CJhAXPF3jerdngYRBs6v4O",
      commentsEnabled: true,
      competitionId: burgerCompetition.id,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      authorId: user.id,
      title: "cheese pull",
      caption: "rate my cheese pull",
      imageUrl:
        "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLlbNQHVjiLYCDJHSPupAO0TX6rKdl59MesxkW",
      competitionId: grilledCheeseCompetition.id,
      location: "San Luis Obispo",
    },
  });

  await prisma.comment.create({
    data: {
      authorId: user.id,
      postId: post1.id,
      content: "Wow I am commenting on my own post",
    },
  });

  await prisma.rating.create({
    data: {
      raterId: user.id,
      postId: post1.id,
      rating: 5,
    },
  });

  await prisma.rating.create({
    data: {
      raterId: user.id,
      postId: post2.id,
      rating: 4,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
