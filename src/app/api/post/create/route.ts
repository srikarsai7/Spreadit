import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { authClient } from "@/lib/auth-client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    // Validate session
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: { cookie: request.headers.get("cookie") || "" },
      },
    });

    console.log("Session:", session);

    if (!session) {
      return NextResponse.json(
        { message: "You must be logged in to create a post" },
        { status: 401 }
      );
    }

    // Parse and validate request body
    const { title, imageUrl, caption, commentsEnabled, tags, competitionId } =
      await request.json();
    const tagList = Array.isArray(tags) ? tags : [];

    if (!title || !imageUrl) {
      return NextResponse.json(
        { message: "Title and image URL are required" },
        { status: 400 }
      );
    }

    // Validate tag names
    const invalidTags = tagList.filter((tag) => !isValidTagName(tag));
    if (invalidTags.length > 0) {
      return NextResponse.json(
        { message: "Invalid tag names provided" },
        { status: 400 }
      );
    }

    // Create the post with tags
    const post = await prisma.post.create({
      data: {
        title,
        imageUrl,
        caption,
        commentsEnabled,
        authorId: session.user.id,
        competitionId,
        postTags: {
          create: tagList.map((tagName: string) => ({
            tag: {
              connectOrCreate: {
                where: { tagId: generateTagId(tagName) }, // Use `tagId` in `where`
                create: { tagId: generateTagId(tagName), name: tagName }, // Create new tag with `tagId`
              },
            },
          })),
        },
      },
      include: {
        postTags: {
          include: { tag: true },
        },
      },
    });

    console.log("Post created:", post);

    // Return the created post
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error); // Log the error for debugging
    return NextResponse.json(
      { message: "An error occurred while creating the post" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

function generateTagId(tagName: string) {
  return `tag_${tagName.toLowerCase().replace(/\s+/g, "_")}`;
}

function isValidTagName(tagName: string) {
  return typeof tagName === "string" && tagName.trim().length > 0;
}
