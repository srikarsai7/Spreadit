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

  const user = await prisma.user.update({
    where: { email: "burger@example.com" },
    data: {
      bio: "Grilled cheese enthusiast",
      image: "/grilled-cheese.jpg",
      location: "New York",
    },
  });

  const burgerCompetition = await prisma.competition.create({
    data: {
      title: "Best Burger",
      description: "January 2024 best burger competition",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-01-31"),
      winnerId: user.id,
    },
  });

  const grilledCheeseCompetition = await prisma.competition.create({
    data: {
      title: "Best Grilled Cheese",
      description: "February 2024 best grilled cheese competition",
      startDate: new Date("2024-02-01"),
      endDate: new Date("2024-02-28"),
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
      },
      {
        userId: user.id,
        competitionId: grilledCheeseCompetition.id,
        name: "Grilled Cheese Enthusiast",
        iconUrl: "/sandwich.png",
      },
    ],
  });

  await prisma.post.createMany({
    data: [
      {
        authorId: user.id,
        title: "Burger 😋",
        caption: "In-N-Out yummy",
        imageUrl:
          "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLuPfPEUi9k7NKS9CJhAXPF3jerdngYRBs6v4O",
      },
      {
        authorId: user.id,
        title: "Wow.",
        caption: "Grilled cheese.",
        imageUrl:
          "https://o5h2p3zgqq.ufs.sh/f/4MFOpbnD35pLlbNQHVjiLYCDJHSPupAO0TX6rKdl59MesxkW",
      },
    ],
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
