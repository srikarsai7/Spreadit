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
        { message: "You must be logged in to toggle comments" },
        { status: 401 }
      );
    }

    const { pollId, commentsEnabled } = await request.json();

    if (!pollId) {
      return NextResponse.json(
        { message: "Poll ID is required" },
        { status: 400 }
      );
    }

    if (typeof commentsEnabled !== "boolean") {
      return NextResponse.json(
        { message: "Comments enabled status must be a boolean" },
        { status: 400 }
      );
    }

    // Find the poll first to check ownership
    const existingPoll = await prisma.poll.findUnique({
      where: { id: pollId },
    });

    if (!existingPoll) {
      return NextResponse.json({ message: "Poll not found" }, { status: 404 });
    }

    // Verify the user owns the poll
    if (existingPoll.authorId !== session.user.id) {
      return NextResponse.json(
        { message: "You can only toggle comments on your own polls" },
        { status: 403 }
      );
    }

    // Update the poll's commentsEnabled field
    const updatedPoll = await prisma.poll.update({
      where: { id: pollId },
      data: { commentsEnabled },
    });

    return NextResponse.json(updatedPoll, { status: 200 });
  } catch (error) {
    console.error("Error toggling comments:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}