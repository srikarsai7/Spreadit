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

  // Add new post
  const addPost = async () => {
    if (newPostTitle && newPostImage) {
      try {
        const response = await fetch(`/api/boards/${boardId}/posts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: newPostTitle, imageUrl: newPostImage }),
        });

        if (response.ok) {
          const newPost = await response.json();
          setPosts([...posts, newPost]);
          setNewPostTitle("");
          setNewPostImage("");
        }
      } catch (error) {
        console.error("Error adding post:", error);
      }
    }
  };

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

      <div className="mt-6 flex flex-col items-center w-full max-w-md gap-2">
        <Input
          type="text"
          placeholder="Post Title"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Image URL"
          value={newPostImage}
          onChange={(e) => setNewPostImage(e.target.value)}
        />
        <Button onClick={addPost} className="w-full">Add Post</Button>
      </div>
    </div>
  );
}