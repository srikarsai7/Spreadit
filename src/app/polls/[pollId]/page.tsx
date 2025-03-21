import Image from "next/image";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/navbar";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import CommentBox from "@/components/comment-box";
import ReportButton from "@/components/report-button";
import PollOptions from "@/components/poll-options";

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

export default async function PollPage({ params }: { params: { pollId: string } }) {
  const { pollId } = params;

  if (!pollId) {
    return <div>Poll ID is missing.</div>;
  }

  // Fetch the poll with its options, votes, and author
  const poll = await prisma.poll.findUnique({
    where: { id: pollId },
    select: {
      id: true,
      question: true,
      imageUrl: true,
      caption: true,
      tags: true,
      createdAt: true,
      updatedAt: true,
      commentsEnabled: true,
      author: {
        select: {
          image: true,
          username: true,
        },
      },
      options: {
        select: {
          id: true,
          optionText: true,
          votes: {
            select: {
              userId: true,
            },
          },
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
    },
  });

  if (!poll) {
    notFound();
  }

  // Get the current session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user.id;
  if (!userId) {
    return <div>Not authenticated</div>; // Handle unauthenticated users
  }

  // Check if the current user has voted on this poll
  const userVote = poll.options.flatMap((option) =>
    option.votes.filter((vote) => vote.userId === userId)
  );


  return (
    <>
      <Navbar />
      <div className="pt-20 flex justify-center min-h-screen bg-black">
        <div className="w-full max-w-md mx-auto">
          {/* Author info */}
          <AuthorInfo image={poll.author.image} username={poll.author.username} />

          {/* Poll container */}
          <Card className="bg-zinc-900 text-white rounded-xl overflow-hidden mb-10">
            {/* Tags */}
            <div className="p-4 pb-2 flex gap-2">
              {poll.tags.map((tag, index) => (
                <Button
                  key={index}
                  size="sm"
                  className="rounded-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 h-8"
                >
                  {tag}
                </Button>
              ))}
            </div>

            {/* Poll question */}
            <div className="px-4 pb-2 flex justify-between items-center">
              <h2 className="text-xl font-bold">{poll.question}</h2>
              <div className="flex gap-2">
                <ReportButton pollId={pollId} />
              </div>
            </div>

            {/* Poll image */}
            {poll.imageUrl && (
              <div className="relative">
                <Image
                  src={poll.imageUrl}
                  alt="Poll Image"
                  width={500}
                  height={400}
                  className="w-full aspect-square object-cover"
                />
              </div>
            )}

            {/* Poll caption (optional) */}
            {poll.caption && (
              <div className="p-4 text-gray-400">{poll.caption}</div>
            )}

            {/* Poll options */}
            <div className="p-4">
              <PollOptions
                pollId={poll.id}
                options={poll.options}
                userId={userId}
                userVote={userVote.length > 0 ? userVote[0] : undefined}
              />
            </div>

            {/* Comments section */}
            {poll.commentsEnabled && (
              <div className="border-t border-zinc-800 mt-2">
                <CommentBox pollId={poll.id} />
                <div className="p-4">
                  {poll.comments.map((comment) => (
                    <div key={comment.id} className="flex items-start gap-3 py-2">
                      <Avatar className="w-8 h-8 bg-zinc-700">
                        <Image
                          src={comment.author.image || "/placeholder.svg"}
                          alt={`${comment.author.username}'s profile picture`}
                          width={32}
                          height={32}
                          className="rounded-full object-cover"
                        />
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex flex-col">
                          <Link href={`/user/${comment.author.username}`}>
                            <span className="text-gray-400">{comment.author.username}</span>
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