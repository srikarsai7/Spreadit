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
  /* Create users */
  await auth.api.signUpEmail({
    body: {
      email: "grilled_cheese@example.com",
      username: "grilled_cheese_123",
      password: "grilled_cheese_123",
      name: "N/A",
    },
  });
  await auth.api.signUpEmail({
    body: {
      email: "burger@example.com",
      username: "burger_321",
      password: "burger_321",
      name: "N/A",
    },
  });
  const user1 = await prisma.user.update({
    where: { email: "grilled_cheese@example.com" },
    data: {
      bio: "Grilled cheese enthusiast",
      image: "/grilled-cheese.jpg",
      location: "New York",
      boards: {
        create: {
          name: "Grilled Cheese",
        },
      },
    },
  });
  const user2 = await prisma.user.update({
    where: { email: "burger@example.com" },
    data: {
      bio: "Burger enthusiast",
      image: "/burger.jpg",
      location: "New York",
      boards: {
        create: {
          name: "Burgers",
        },
      },
    },
  });

  /* Create competitions */
  const burgerCompetition = await prisma.competition.create({
    data: {
      title: "Best Burger: January 2025",
      description: "January 2025 best burger competition",
      startDate: new Date("2025-01-02"),
      endDate: new Date("2025-01-31"),
      winnerId: user1.id,
    },
  });
  const grilledCheeseCompetition = await prisma.competition.create({
    data: {
      title: "Best Grilled Cheese: March 2025",
      description: "March 2025 best grilled cheese competition",
      startDate: new Date("2025-03-01"),
      endDate: new Date("2025-03-31"),
    },
  });

  /* Create badges */
  await prisma.badge.create({
    data: {
      userId: user1.id,
      competitionId: burgerCompetition.id,
      name: "Burger Lover",
      iconUrl: "/hamburger.png",
      awardedAt: new Date("2024-01-31"),
    },
  });

  /* Create posts */
  const user1_post1 = await prisma.post.create({
    data: {
      authorId: user1.id,
      title: "Animal style 😋",
      caption: "in-n-out yummy",
      imageUrl:
        "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLuPfPEUi9k7NKS9CJhAXPF3jerdngYRBs6v4O",
      commentsEnabled: true,
      competitionId: burgerCompetition.id,
    },
  });
  const user1_post2 = await prisma.post.create({
    data: {
      authorId: user1.id,
      title: "cheese pull",
      caption: "rate my cheese pull",
      imageUrl:
        "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLlbNQHVjiLYCDJHSPupAO0TX6rKdl59MesxkW",
      competitionId: grilledCheeseCompetition.id,
      location: "San Luis Obispo",
    },
  });
  await prisma.post.create({
    data: {
      authorId: user2.id,
      title: "I love burger",
      caption: "This is a burger",
      imageUrl:
        "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLuPh3iD9k7NKS9CJhAXPF3jerdngYRBs6v4Ot",
      competitionId: burgerCompetition.id,
      location: "San Luis Obispo",
    },
  });

  /* Create comments */
  await prisma.comment.create({
    data: {
      authorId: user1.id,
      postId: user1_post1.id,
      content: "Wow I am commenting on my own post",
    },
  });

  /* Create ratings */
  await prisma.rating.create({
    data: {
      raterId: user1.id,
      postId: user1_post1.id,
      rating: 5,
      createdAt: new Date("2025-01-02"),
    },
  });
  await prisma.rating.create({
    data: {
      raterId: user1.id,
      postId: user1_post2.id,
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
