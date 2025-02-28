import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { authClient } from "@/lib/auth-client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { data: session } = await authClient.getSession({ fetchOptions: { headers: { cookie: request.headers.get('cookie') || '' } } });

    console.log("Session:", session);
    
    if (!session) {
      return NextResponse.json(
        { message: "You must be logged in to create a post" },
        { status: 401 }
      );
    }

    const { title, imageUrl, caption, commentsEnabled } = await request.json();

    if (!title || !imageUrl) {
      return NextResponse.json(
        { message: "Title and image URL are required" },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title,
        imageUrl,
        caption,
        commentsEnabled,
        authorId: session.user.id,
      },
    });

    console.log("Post created:", post);

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: JSON.stringify(error) },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}