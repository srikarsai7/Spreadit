import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: { boardId: string } }) {
  try {
    const { boardId } = params;

    const board = await prisma.board.findUnique({
      where: { id: boardId },
      select: { name: true },
    });

    if (!board) {
      return NextResponse.json(
        { error: "Board not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ name: board.name });
  } catch (error) {
    console.error("Error fetching board:", error);
    return NextResponse.json(
      { error: "Failed to fetch board" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request, { params }: { params: { boardId: string } }) {
  try {
    const { boardId } = params;
    const { title, imageUrl, authorId } = await request.json();


    const boardExists = await prisma.board.findUnique({
      where: { id: boardId },
    });

    if (!boardExists) {
      return NextResponse.json(
        { error: "Board not found" },
        { status: 404 }
      );
    }

 
    const newPost = await prisma.post.create({
      data: {
        title,
        imageUrl,
        authorId,
        boards: { connect: { id: boardId } },
      },
    });

    return NextResponse.json(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}