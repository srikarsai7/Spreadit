"use client";

import { authClient } from "@/lib/auth-client";

export default function Home() {
  const { data: session } = authClient.useSession();

  return (
    <main className="min-h-screen p-8 flex flex-col justify-center items-center gap-4">
      <h1 className="text-4xl font-bold">Welcome to SpreadIt</h1>
      {session && (
        <p className="text-xl">
          Hello, {session.user?.username || "Anonymous"}
        </p>
      )}
    </main>
  );
}
