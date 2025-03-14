"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface BoardFormProps {
  boardId: string;
  boardName: string;
  initialPosts?: { id: string; title: string; imageUrl: string }[];
}

export default function BoardForm({ boardId, boardName, initialPosts = [] }: BoardFormProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostImage, setNewPostImage] = useState("");

  return (
    <div className="flex flex-col items-center p-6 w-full min-h-screen">
      <h1 className="text-3xl font-bold mb-6">{boardName}</h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-4xl">
        {posts.map((post) => (
          <Card key={post.id} className="w-full">
            <CardContent>
              <img src={post.imageUrl} alt={post.title} className="w-full h-40 object-cover rounded-md" />
              <p className="mt-2 text-center font-semibold">{post.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      </div>
  );
}