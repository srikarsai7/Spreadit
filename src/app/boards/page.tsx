import prisma from "@/lib/prisma";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";

export default async function BoardsPage() {
  
  const headersList = await headers();

  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: {
        cookie: headersList.get("cookie") || "",
      },
    },
  });

  if (!session?.user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500 text-2xl">You must be logged in to view boards.</p>
      </div>
    );
  }

  const boards = await prisma.board.findMany({
    where: { userId: session.user.id },
  });

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center p-6 w-full min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Boards</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {boards.length > 0 ? (
            boards.map((board) => (
              <Link key={board.id} href={`/boards/${board.id}`}>
                <div className="p-6 border rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                  <h2 className="text-xl font-semibold text-center">
                    {board.name}
                  </h2>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-center text-gray-500">No boards available.</p>
          )}
        </div>
      </div>
    </>
  );
}