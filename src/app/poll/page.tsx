"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/navbar";

const Textarea = ({ ...props }) => (
  <textarea
    className="w-full p-2 border rounded-md bg-black text-white"
    {...props}
  />
);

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

interface Poll {
  question: string;
  options: string[];
  imageUrl?: string;
  commentsEnabled: boolean;
}

const PollForm: React.FC = () => {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<string[]>(["", ""]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentsEnabled, setCommentsEnabled] = useState(true);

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
      const file = e.target.files[0];
      // Validate file type and size
      if (!file.type.startsWith("image/")) {
        setError("Please upload a valid image file.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        setError("Image size must be less than 5MB.");
        return;
      }
      setImageFile(file);
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    setOptions((prev) => {
      const newOptions = [...prev];
      newOptions[index] = value;
      return newOptions;
    });
  };

  const addOption = () => {
    setOptions((prev) => [...prev, ""]);
  };

  const handlePost = async () => {
    if (!question || options.some((option) => option.trim() === "")) {
      setError("Please provide a question and at least two valid options for your poll.");
      return;
    }
  
    setIsLoading(true);
    setError(null);
  
    try {
      let imageUrl: string | undefined;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }
  
      const poll: Poll = {
        question,
        options,
        imageUrl,
        commentsEnabled,
      };
  
      const response = await fetch("/api/poll/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(poll),
      });
  
      if (!response.ok) {
        const errorResponse = await response.json();
        throw new Error(errorResponse.message || "Failed to create poll. Please try again.");
      }
  
      // Parse the response to get the created poll
      const data = await response.json();
      const pollId = data.poll.id;
  
      // Redirect to the newly created poll's page
      router.push(`/polls/${pollId}`);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "An error occurred while creating the poll. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  return (
    <>
      <Navbar />
      <div className="max-w-lg mx-auto p-4 space-y-4">
        <h2 className="text-xl font-bold">Create a Poll</h2>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        <Textarea
          placeholder="Poll question"
          value={question}
          onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setQuestion(e.target.value)}
          disabled={isLoading}
        />
        {options.map((option, index) => (
          <Input
            key={index}
            placeholder={`Option ${index + 1}`}
            value={option}
            onChange={(e) => handleOptionChange(index, e.target.value)}
            disabled={isLoading}
          />
        ))}
        <Button onClick={addOption} className="w-full" disabled={isLoading}>
          Add Option
        </Button>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full p-2 border rounded-md"
          disabled={isLoading}
        />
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
        <Button onClick={handlePost} className="w-full" disabled={isLoading}>
          {isLoading ? "Posting..." : "Create Poll"}
        </Button>
      </div>
    </>
  );
};

export default PollForm;