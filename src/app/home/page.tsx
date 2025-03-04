import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import PostGrid from "@/components/post-grid";
import Navbar from "@/components/navbar";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return <div>Not authenticated</div>;
  }

  const posts = await prisma.post.findMany();

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black">
        <div className="max-w-6xl mx-auto px-4 pt-20">
          <PostGrid posts={posts} />
        </div>
      </div>
    </>
  );
}
