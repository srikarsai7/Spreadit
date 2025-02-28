"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";


export default function BoardForm() {
  const [boardName] = useState("Example Board");
interface BoardFormProps {
  boardName: string;
}

export default function BoardForm({ boardName }: BoardFormProps) {
  const [posts, setPosts] = useState([
    { id: 1, title: "Example sandwich 1", image: "https://via.placeholder.com/150" },
    { id: 2, title: "Example sandwich 2", image: "https://via.placeholder.com/150" },
  ]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostImage, setNewPostImage] = useState("");

  const addPost = () => {
    if (newPostTitle && newPostImage) {
      setPosts([...posts, { id: posts.length + 1, title: newPostTitle, image: newPostImage }]);
      setNewPostTitle("");
      setNewPostImage("");
    }
  };

  return (
    <div className="flex flex-col items-center p-6 w-full min-h-screen">
      <h1 className="text-3xl font-bold mb-6">{boardName}</h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-4xl">
        {posts.map((post) => (
          <Card key={post.id} className="w-full">
            <CardContent>
              <img src={post.image} alt={post.title} className="w-full h-40 object-cover rounded-md" />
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