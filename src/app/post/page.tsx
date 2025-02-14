"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Textarea = ({ ...props }) => (
  <textarea 
    className="w-full p-2 border rounded-md bg-black text-white" 
    {...props} 
  />
);

interface SandwichPost {
  id: string;
  user_id: string;
  title: string;
  image_url: string;
  caption?: string;
  created_at: string;
}

const SandwichPostForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [posts, setPosts] = useState<SandwichPost[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handlePost = () => {
    if (!title || !imageFile) return;
    
    const newPost: SandwichPost = {
      id: crypto.randomUUID(),
      user_id: "sample-user-id", // Replace with actual user ID
      title,
      image_url: URL.createObjectURL(imageFile),
      caption,
      created_at: new Date().toISOString(),
    };

    setPosts((prevPosts) => [newPost, ...prevPosts]);
    setTitle("");
    setImageFile(null);
    setCaption("");
  };

  return (
    <div className="max-w-lg mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Post a Sandwich</h2>
      <Input 
        placeholder="Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleFileChange} 
        className="w-full p-2 border rounded-md"
      />
      <Textarea styles="color:#fff;"
        placeholder="Caption (optional)" 
        value={caption} 
        onChange={(e) => setCaption(e.target.value)} 
      />
      <Button onClick={handlePost} className="w-full">Post</Button>
      
      <div className="space-y-4 mt-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <img 
                src={post.image_url} 
                alt={post.title} 
                className="w-full max-h-96 object-contain rounded-lg mt-2"
              />
              {post.caption && <p className="mt-2 text-gray-600">{post.caption}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SandwichPostForm;
