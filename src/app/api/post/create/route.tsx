// app/api/post/create/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: { json: () => PromiseLike<{ user_id: any; title: any; image_url: any; caption: any; }> | { user_id: any; title: any; image_url: any; caption: any; }; }) {
  try {
    const { user_id, title, image_url, caption } = await request.json();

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