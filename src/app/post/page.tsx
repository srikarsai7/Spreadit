"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/navbar";

const Textarea = ({ ...props }) => (
  <textarea
    className="w-full p-2 border rounded-md bg-black text-white"
    {...props}
  />
);

// Custom toggle button component
const ToggleButton = ({
  id,
  checked,
  onChange,
  disabled,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) => (
  <button
    id={id}
    type="button"
    onClick={() => onChange(!checked)}
    disabled={disabled}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
      checked ? "bg-green-500" : "bg-gray-300"
    } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    aria-pressed={checked}
  >
    <span className="sr-only">Toggle comments</span>
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
        checked ? "translate-x-6" : "translate-x-1"
      }`}
    />
  </button>
);

interface SandwichPost {
  id: string;
  user_id: string;
  title: string;
  imageUrl: string;
  caption?: string;
  created_at: string;
  commentsEnabled: boolean;
  tags: string[];
  competitionId: string;
}

const SandwichPostForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [posts, setPosts] = useState<SandwichPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentsEnabled, setCommentsEnabled] = useState(true);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [competitionId, setCompetitionId] = useState<string | null>(null);
  const [location, setLocation] = useState("");

  const { data: session, isPending } = useSession();

  useEffect(() => {
    const competitionId = searchParams.get("competitionId");
    if (competitionId) {
      setCompetitionId(competitionId);
    }
  }, [searchParams]);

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
      const imageUrl = await base64EncodeImage(imageFile);

      const response = await fetch("/api/post/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          imageUrl,
          caption,
          commentsEnabled,
          tags,
          competitionId,
          location,
        }),
      });

      if (!response.ok) {
        const errorResponse = await response.json();
        throw new Error(errorResponse.message || "Failed to create post");
      }

      const createdPost = await response.json();
      setPosts((prev) => [createdPost, ...prev]);

      setTitle("");
      setImageFile(null);
      setCaption("");
      setCommentsEnabled(true);
      setTags([]);
      router.push(`/posts/${createdPost.id}`);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "An error occurred while creating the post"
      );
    } finally {
      setIsLoading(false);
    }
  };
  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const deleteTag = (tagToDelete: string) => {
    setTags(tags.filter((tag) => tag !== tagToDelete));
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const toggleComments = (postId: string, enabled: boolean) => {
    fetch(`/api/post/toggle-comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postId, commentsEnabled: enabled }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to toggle comments");
        }
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, commentsEnabled: enabled } : post
          )
        );
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  return (
    <>
      <Navbar />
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
          onChange={(e: { target: { value: React.SetStateAction<string> } }) =>
            setCaption(e.target.value)
          }
          disabled={isLoading}
        />
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Add a tag"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            disabled={isLoading}
          />
          <Button onClick={addTag} disabled={isLoading}>
            Add Tag
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <div
              key={tag}
              className="flex items-center bg-gray-500 px-2 py-1 rounded-md"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => deleteTag(tag)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <ToggleButton
            id="comments-toggle"
            checked={commentsEnabled}
            onChange={setCommentsEnabled}
            disabled={isLoading}
          />
          <label
            htmlFor="comments-toggle"
            className="text-sm font-medium leading-none cursor-pointer"
          >
            {commentsEnabled ? "Comments enabled" : "Comments disabled"}
          </label>
        </div>

        <Input
          placeholder="Location (optional)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          disabled={isLoading}
        />

        <Button onClick={handlePost} className="w-full" disabled={isLoading}>
          {isLoading ? "Posting..." : "Post"}
        </Button>
      </div>
    </>
  );
};

async function base64EncodeImage(imageFile: File | null) {
  if (!imageFile) return "";

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(imageFile);
  });
}

export default SandwichPostForm;
