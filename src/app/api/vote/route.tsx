import { NextResponse } from "next/server";
import { authClient } from "@/lib/auth-client";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    // Get the current session or user
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: {
          cookie: request.headers.get("cookie") || "", // Pass the cookie header
        },
      },
    });

    console.log("Session:", session); // Debugging: Log the session

    // Check if the user is authenticated
    if (!session || !session.user?.id) {
      return NextResponse.json(
        { error: "You must be logged in to vote." },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // Parse the request body
    const { pollId, optionId } = await request.json();

    if (!pollId || !optionId) {
      return NextResponse.json(
        { error: "pollId and optionId are required." },
        { status: 400 }
      );
    }

    // Check if the poll and option exist
    const poll = await prisma.poll.findUnique({
      where: { id: pollId },
      include: { options: true },
    });

    if (!poll) {
      return NextResponse.json(
        { error: "Poll not found." },
        { status: 404 }
      );
    }

    const optionExists = poll.options.some((option) => option.id === optionId);
    if (!optionExists) {
      return NextResponse.json(
        { error: "Invalid poll option." },
        { status: 400 }
      );
    }

    // Check if the user has already voted on this poll
    const existingVote = await prisma.pollVote.findFirst({
      where: {
        userId: userId,
        pollId: pollId,
      },
    });

    if (existingVote) {
      return NextResponse.json(
        { error: "You have already voted on this poll." },
        { status: 400 }
      );
    }

    // Record the vote
    await prisma.pollVote.create({
      data: {
        userId: userId,
        pollOptionId: optionId,
        pollId: pollId,
      },
    });

    return NextResponse.json(
      { success: true, message: "Vote recorded successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/vote:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your vote." },
      { status: 500 }
    );
  }
}