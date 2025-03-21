import Image from "next/image";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import StarRating from "@/components/star-rating";
import Navbar from "@/components/navbar";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import React from "react";
import SaveButton from "@/components/save-button";
import CommentBox from "@/components/comment-box";
import { getAverageRating } from "@/lib/utils";
import ReportButton from "@/components/report-button";

function AuthorInfo({
  image,
  username,
}: {
  image: string | null;
  username: string | null;
}) {
  "use client";
  return (
    <Link href={`/user/${username}`}>
      <div className="flex items-center gap-3 mb-4 hover:cursor-pointer">
        <Avatar className="w-10 h-10">
          <Image
            src={image || "/placeholder.svg"}
            alt={`${username}'s profile picture`}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        </Avatar>
        <span className="text-white font-medium">{username}</span>
      </div>
    </Link>
  );
}

export default async function PostPage({
  params,
}: {
  params: { postId: string };
}) {
  const { postId } = params; // Fix: Remove `await`

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: {
      title: true,
      imageUrl: true,
      caption: true,
      createdAt: true,
      averageRating: true,
      commentsEnabled: true,
      location: true,
      ratings: {
        select: {
          rating: true,
        },
      },
      comments: {
        select: {
          id: true,
          content: true,
          author: { 
            select: {
              username: true,
              image: true,
            },
          },
        },
      },
      author: {
        select: {
          username: true,
          image: true,
        },
      },
      postTags: {
        select: {
          tag: {
            select: {
              tagId: true,
              name: true, // Access tag details here
            },
          },
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  // Get logged in user
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const username = session?.user.username;
  if (!username) {
    return <div>Not authenticated</div>; // TODO: redirect properly
  }

  const rating =
    (
      await prisma.rating.findUnique({
        where: {
          raterId_postId: {
            postId: postId,
            raterId: session.user.id,
          },
        },
        select: {
          rating: true,
        },
      })
    )?.rating || 0;

  // Get logged in user's boards
  const user = await prisma.user.findUnique({
    where: { username },
    select: {
      boards: {
        select: {
          id: true,
          name: true,
          createdAt: true,
          updatedAt: true,
          userId: true,
          posts: {
            where: {
              id: postId,
            },
            select: {
              id: true,
            },
          },
        },
      },
    },
  });

  if (!user) {
    return <div>ERROR: User not found</div>;
  }

  return (
    <>
      <Navbar />
      <div className="pt-20 flex justify-center min-h-screen bg-black">
        <div className="w-full max-w-md mx-auto">
          {/* Author info */}
          <AuthorInfo
            image={post.author.image}
            username={post.author.username}
          />

          {/* Post container */}
          <Card className="bg-zinc-900 text-white rounded-xl overflow-hidden mb-10">
            {/* Post header */}
            <div className="px-4 py-2 flex justify-between items-center">
              <h2 className="text-xl font-bold">{post.title}</h2>
              <div className="flex gap-2">
                <ReportButton postId={postId} />
              </div>
            </div>

            {/* Post image */}
            <div className="relative">
              <Image
                src={post.imageUrl}
                alt="Cheeseburger"
                width={500}
                height={400}
                className="w-full aspect-square object-cover"
              />
            </div>

            {/* Caption */}
            <div className="p-4 text-gray-400">{post.caption}</div>

            {/* Rating */}
            <div className="px-4 pb-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">★</span>
                <span className="text-xl font-bold">
                  {getAverageRating(post.ratings.map((r) => r.rating))}
                </span>
                <span className="text-gray-400 text-sm">
                  {post.ratings.length} total ratings
                </span>
              </div>
              <SaveButton boards={user.boards} postId={postId} />
            </div>

            {/* Your rating */}
            <div className="px-4 pb-2 flex items-center gap-2">
              <span className="text-gray-400">Your rating:</span>
              <StarRating postId={postId} existingRating={rating} />
            </div>

            {/* Tags */}
            {post.postTags.length > 0 && (
              <div className="px-4 pb-2 flex flex-col space-y-2">
                <h3 className="text-gray-400 mb-1">Tags</h3>
                <div className="flex gap-2 flex-wrap">
                  {post.postTags.map((postTag) => (
                    <Button
                      key={postTag.tag.name}
                      className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600"
                    >
                      {postTag.tag.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Location */}
            {post.location && (
              <div className="px-4 pb-2 flex items-center gap-2">
                <span className="text-gray-400">Location:</span>
                <span className="text-gray-400 truncate">{post.location}</span>
              </div>
            )}

            {/* Comments */}
            {post.commentsEnabled && (
              <div className="border-t border-zinc-800 mt-2">
                <CommentBox postId={postId} />
                <div className="p-4">
                  {post.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="flex items-start gap-3 py-2"
                    >
                      <Avatar className="w-8 h-8 bg-zinc-700">
                        <Image
                          src={comment.author.image || "/placeholder.svg"} // Use `author` instead of `user`
                          alt={`${comment.author.username}'s profile picture`} // Use `author` instead of `user`
                          width={32}
                          height={32}
                          className="rounded-full object-cover"
                        />
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex flex-col">
                          <Link href={`/user/${comment.author.username}`}> {/* Use `author` instead of `user` */}
                            <span className="text-gray-400">
                              {comment.author.username} {/* Use `author` instead of `user` */}
                            </span>
                          </Link>
                          <p className="mt-1">{comment.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}