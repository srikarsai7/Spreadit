import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Post } from "@prisma/client";

interface PostGridProps {
  posts: Post[];
}

export default function PostGrid({ posts }: PostGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {posts.map((post, i) => (
        <Link
          href={`/posts/${post.id}`}
          key={i}
          className="block transition-transform hover:scale-105"
        >
          <div className="aspect-square">
            <Image
              src={post.imageUrl}
              alt={`Grid image ${i + 1}`}
              width={300}
              height={300}
              className="rounded-lg object-cover w-full h-full"
            />
            <div className="text-white text-center mt2">
              <p className="font-semibold">{post.title}</p>
              <p className="flex items-center justify-center gap-1">
                <Star className="w-4 h-4 text-yellow-400" />{" "}
                {post.averageRating || "N/A"}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
