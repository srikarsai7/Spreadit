// app/api/post/create/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth"; // Import NextAuth.js session
import { authOptions } from "@/app/api/auth"; 
const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    // Get the authenticated user's session
    const session = await getServerSession(authOptions);

    // If no session or user, return unauthorized
    if (!session || !session.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Extract the authenticated user's ID
    const user_id = session.user.id;

    // Parse the request body
    const { title, image_url, caption } = await request.json();

    // Create the post with the authenticated user's ID
    const post = await prisma.post.create({
      data: {
        user_id,
        title,
        image_url,
        caption,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}