"use client";

import { useParams, useRouter } from "next/navigation";
import BoardForm from "@/components/board-form";
import { useState, useEffect } from "react";
import Navbar from "@/components/navbar";

export default function BoardPage() {
  const { boardId } = useParams();
  const router = useRouter();

  if (typeof boardId !== "string") {
    router.push("/boards");
    return null;
  }

  const [boardName, setBoardName] = useState("");
  const [posts, setPosts] = useState<{ id: string; title: string; imageUrl: string }[]>([]);

  useEffect(() => {
    // Fetch from database
    const fetchBoardData = async () => {
      try {
        // board name
        const boardResponse = await fetch(`/api/boards/${boardId}`);
        const boardData = await boardResponse.json();
        setBoardName(boardData.name);

        // posts for board
        const postsResponse = await fetch(`/api/boards/${boardId}/posts`);
        const postsData = await postsResponse.json();
        setPosts(postsData.posts);
      } catch (error) {
        console.error("Error finding board data: ", error);
        setBoardName("Unknown Board");
      }
    };

    fetchBoardData();
  }, [boardId]);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center p-6 w-full min-h-screen">
        <BoardForm boardId={boardId} boardName={boardName} initialPosts={posts} />
      </div>
    </>
  );
}