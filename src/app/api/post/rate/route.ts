import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { authClient } from "@/lib/auth-client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        { message: "You must be logged in to rate a post" },
        { status: 401 }
      );
    }

    const { postId, rating } = await request.json();

    if (!postId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        {
          message: "Please provide a valid postId and a rating between 1 and 5",
        },
        { status: 400 }
      );
    }

    const existingRating = await prisma.rating.findUnique({
      where: {
        raterId_postId: {
          raterId: session.user.id,
          postId,
        },
      },
    });

    if (existingRating) {
      // Update the rating if it already exists
      await prisma.rating.update({
        where: { id: existingRating.id },
        data: { rating },
      });
    } else {
      // Create a new rating
      await prisma.rating.create({
        data: {
          raterId: session.user.id,
          postId,
          rating,
        },
      });
    }

    return NextResponse.json({ message: "Rating submitted successfully" });
  } catch (error) {
    console.error("Error in submitting rating:", error);
    return NextResponse.json(
      { message: "Failed to submit rating" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
