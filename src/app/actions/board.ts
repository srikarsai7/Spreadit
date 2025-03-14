'use server'

import prisma from "@/lib/prisma";

export async function updatePostInBoard(boardId: string, postId: string, add: boolean) {
  if (add) {
    await prisma.board.update({
      where: { id: boardId },
      data: {
        posts: {
          connect: { id: postId }
        }
      }
    });
  } else {
    await prisma.board.update({
      where: { id: boardId },
      data: {
        posts: {
          disconnect: { id: postId }
        }
      }
    });
  }
}