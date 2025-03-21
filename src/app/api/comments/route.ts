import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // Get the session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    // Check if the user is authenticated
    if (!session?.user.id) {
      return NextResponse.json(
        { error: "You must be logged in to comment." },
        { status: 401 }
      );
    }

    // Parse the request body
    const { postId, pollId, content } = await request.json();

    // Validate input
    if (!content) {
      return NextResponse.json(
        { error: "Content is required." },
        { status: 400 }
      );
    }

    // Ensure either postId or pollId is provided, but not both
    if (!postId && !pollId) {
      return NextResponse.json(
        { error: "Either postId or pollId is required." },
        { status: 400 }
      );
    }

    if (postId && pollId) {
      return NextResponse.json(
        { error: "Only one of postId or pollId can be provided." },
        { status: 400 }
      );
    }

    // Check if the post or poll exists
    if (postId) {
      const post = await prisma.post.findUnique({
        where: { id: postId },
      });

      if (!post) {
        return NextResponse.json(
          { error: "Post not found." },
          { status: 404 }
        );
      }
    }

    if (pollId) {
      const poll = await prisma.poll.findUnique({
        where: { id: pollId },
      });

      if (!poll) {
        return NextResponse.json(
          { error: "Poll not found." },
          { status: 404 }
        );
      }
    }

    // Create the comment
    const comment = await prisma.comment.create({
      data: {
        content,
        postId: postId || null, // Explicitly set postId (or null)
        pollId: pollId || null, // Explicitly set pollId (or null)
        authorId: session.user.id, // Set the authorId from the session
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json(
      { error: "An error occurred while creating the comment." },
      { status: 500 }
    );
  }
}