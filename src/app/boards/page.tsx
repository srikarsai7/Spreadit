"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import BoardsForm from "@/components/boards-form";
import Navbar from "@/components/navbar";

export default function BoardsPage() {
  const [boards, setBoards] = useState<{ id: number; name: string }[]>([]);

  // Fetch boards from database
  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const response = await fetch("/api/boards");
        const data = await response.json();
        setBoards(data.boards);
      } catch (error) {
        console.error("Error fetching boards:", error);
      }
    };

    fetchBoards();
  }, []);

  // Add new board to database
  const addBoard = async (newBoardName: string) => {
    try {
      const response = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newBoardName }),
      });

      if (response.ok) {
        const newBoard = await response.json();
        setBoards([...boards, newBoard]);
      }
    } catch (error) {
      console.error("Error adding board:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center p-6 w-full min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Boards</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {boards.map((board) => (
            <Link key={board.id} href={`/boards/${board.id}`}>
              <div className="p-6 border rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <h2 className="text-xl font-semibold text-center">
                  {board.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <BoardsForm onAddBoard={addBoard} />
        </div>
      </div>
    </>
  );
}