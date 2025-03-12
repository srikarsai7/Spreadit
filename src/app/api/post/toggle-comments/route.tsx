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

    const { postId, commentsEnabled } = await request.json();

    if (!postId) {
      return NextResponse.json(
        { message: "Post ID is required" },
        { status: 400 }
      );
    }

    if (typeof commentsEnabled !== "boolean") {
      return NextResponse.json(
        { message: "Comments enabled status must be a boolean" },
        { status: 400 }
      );
    }

    // Find the post first to check ownership
    const existingPost = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!existingPost) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    // Verify the user owns the post
    if (existingPost.authorId !== session.user.id) {
      return NextResponse.json(
        { message: "You can only toggle comments on your own posts" },
        { status: 403 }
      );
    }

    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: { commentsEnabled },
    });

    return NextResponse.json(updatedPost, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
