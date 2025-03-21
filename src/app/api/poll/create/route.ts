import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { authClient } from "@/lib/auth-client";

const prisma = new PrismaClient();

interface PollData {
  question: string;
  options: string[];
  imageUrl?: string;
  commentsEnabled: boolean;
}

export async function POST(request: Request) {
  try {
    // Fetch the session using authClient
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
      },
    });

    console.log("Session:", session);

    if (!session) {
      return NextResponse.json(
        { error: "You must be logged in to create a poll." },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    console.log("Authenticated User ID:", userId);

    // Parse the request body
    const { question, options, imageUrl, commentsEnabled }: PollData =
      await request.json();
    console.log("Request Body:", { question, options, imageUrl, commentsEnabled });

    // Validate the input
    if (!question || options.length < 2 || options.some((option) => !option.trim())) {
      return NextResponse.json(
        { error: "Please provide a question and at least two valid options." },
        { status: 400 }
      );
    }

    // Create the poll in the database
    const poll = await prisma.poll.create({
      data: {
        question,
        imageUrl: imageUrl || null,
        commentsEnabled,
        authorId: userId,
        options: {
          create: options.map((optionText) => ({
            optionText,
          })),
        },
      },
      include: {
        options: true,
      },
    });

    console.log("Poll created:", poll);

    return NextResponse.json(
      { success: true, poll },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating poll:", error);
    return NextResponse.json(
      { error: "An error occurred while creating the poll." },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}