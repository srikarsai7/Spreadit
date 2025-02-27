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

    const { title, imageUrl, caption } = await request.json();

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
        authorId: session.user.id,
      },
    });

    return NextResponse.json(post, { status: 201 });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}