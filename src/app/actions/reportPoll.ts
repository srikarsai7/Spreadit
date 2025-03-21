"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function reportPoll(pollId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user.id) {
    throw new Error("Not authenticated");
  }

  // Check if the user has already reported this poll
  const existingReport = await prisma.pollReport.findUnique({
    where: {
      pollId_reporterId: {
        pollId: pollId,
        reporterId: session.user.id,
      },
    },
  });

  if (existingReport) {
    throw new Error("You have already reported this poll.");
  }

  // Create a new report
  await prisma.pollReport.create({
    data: {
      pollId: pollId,
      reporterId: session.user.id,
    },
  });
}