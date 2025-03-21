"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface CommentBoxProps {
  postId?: string;
  pollId?: string;
}

export default function CommentBox({ postId, pollId }: CommentBoxProps) {
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!comment.trim()) return;

    try {
      // Send the request to the /api/comments endpoint
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          postId,
          pollId,
          content: comment,
        }),
      });

      if (!response.ok) throw new Error("Failed to post comment");

      setComment("");
      window.location.reload(); // Refresh to show the new comment
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      <Textarea
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="bg-zinc-800 border-zinc-700 text-white"
      />
      <Button
        onClick={handleSubmit}
        className="self-end bg-blue-500 hover:bg-blue-600 text-white"
      >
        Post
      </Button>
    </div>
  );
}