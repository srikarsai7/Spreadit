"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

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
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [posts, setPosts] = useState<SandwichPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handlePost = async () => {
    if (!title || !imageFile) {
      setError("Please provide both a title and an image");
      return;
    }

    setIsLoading(true);
    setError(null);
  
    try {
      const image_url = URL.createObjectURL(imageFile);
  
      const response = await fetch("/api/post/create", {
        method: "POST",
        credentials: 'include',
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
        const errorResponse = await response.json();
        throw new Error(errorResponse.message || "Failed to create post");
      }
  
      const createdPost = await response.json();
      setPosts(prev => [createdPost, ...prev]);
      
      setTitle("");
      setImageFile(null);
      setCaption("");
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred while creating the post");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Post a Sandwich</h2>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isLoading}
      />
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="w-full p-2 border rounded-md"
        disabled={isLoading}
      />
      <Textarea
        placeholder="Caption (optional)"
        value={caption}
        onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setCaption(e.target.value)}
        disabled={isLoading}
      />
      <Button 
        onClick={handlePost} 
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? "Posting..." : "Post"}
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