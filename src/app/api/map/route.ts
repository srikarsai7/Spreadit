import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      where: {
        location: {
          not: null
        }
      },
      select: {
        id: true,
        title: true,
        imageUrl: true,
        caption: true,
        location: true,
        authorId: true
      }
    });
    
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}