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

  const handlePost = async () => {
    if (!title || !imageFile) return;
  
    try {
      // Upload the image file to a storage service (e.g., Cloudinary, AWS S3)
      // For now, we'll use a placeholder URL
      const image_url = URL.createObjectURL(imageFile);
  
      // Make the API request to create the post
      const response = await fetch("/api/post/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          image_url,
          caption,
        }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to create post");
      }
  
      const createdPost = await response.json();
      console.log("Created post:", createdPost);
    } catch (error) {
      console.error("Error creating post:", error);
    }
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
      <Textarea
        styles="color:#fff;"
        placeholder="Caption (optional)"
        value={caption}
        onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setCaption(e.target.value)}
      />
      <Button onClick={handlePost} className="w-full">
        Post
      </Button>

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
              {post.caption && (
                <p className="mt-2 text-gray-600">{post.caption}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SandwichPostForm;