"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function reportPost(postId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user.id) {
    throw new Error("Not authenticated");
  }

  await prisma.postReport.create({
    data: {
      postId: postId,
      reporterId: session.user.id,
    },
  });
}
