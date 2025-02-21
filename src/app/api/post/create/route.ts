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

    const { title, image_url, caption } = await request.json();

    if (!title || !image_url) {
      return NextResponse.json(
        { message: "Title and image URL are required" },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title,
        image_url,
        caption,
        user_id: session.user.id,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error in POST handler:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}