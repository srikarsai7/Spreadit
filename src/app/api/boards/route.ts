import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { authClient } from "@/lib/auth-client";

export async function GET(request: Request) {
  try {
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
      },
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "You must be logged in to view boards" },
        { status: 401 }
      );
    }

    const boards = await prisma.board.findMany({
      where: { userId: session.user.id },
    });

    return NextResponse.json({ boards });
  } catch (error) {
    console.error("Error fetching boards:", error);
    return NextResponse.json(
      { error: "Failed to fetch boards" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
 
    const { data: session } = await authClient.getSession({
      fetchOptions: {
        headers: {
          cookie: request.headers.get("cookie") || ""
        }
      }
    });

    console.log("Board Session:", session);
    
    if (!session?.user) {
      return NextResponse.json(
        { message: "You must be logged in to create a board" },
        { status: 401 }
      );
    }

    const { name } = await request.json();

    if (!name) {
      return NextResponse.json(
        { message: "Board name is required" },
        { status: 400 }
      );
    }

    const board = await prisma.board.create({
      data: {
        name,
        userId: session.user.id,
      },
    });

    console.log("Board created:", board);

    return NextResponse.json(board, { status: 201 });
  } catch (error) {
    console.error("Board creation error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

