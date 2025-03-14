"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";

export async function updatePfp(url: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return;

  await prisma.user.update({
    where: { id: session.user.id },
    data: { image: url },
  });
}
