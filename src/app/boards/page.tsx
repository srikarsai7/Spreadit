"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import BoardsForm from "@/components/boards-form";
import Image from "next/image";

interface Board {
  id: string;
  name: string;
  userId: string;
}

export default function BoardsPage() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const gradientColors = [
    "from-blue-500 to-purple-500",
    "from-green-500 to-yellow-500",
    "from-pink-500 to-red-500",
    "from-indigo-500 to-blue-500",
    "from-teal-500 to-cyan-500",
    "from-orange-500 to-amber-500",
  ];

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const response = await fetch("/api/boards");
        if (!response.ok) throw new Error("Failed to fetch boards");

        const data = await response.json();
        setBoards(data.boards);
      } catch (error) {
        console.error("Error fetching boards:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBoards();
  }, []);

  const handleAddBoard = async (boardName: string) => {
    try {
      const response = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: boardName }),
      });

      if (!response.ok) throw new Error("Failed to create board");

      const newBoard = await response.json();
      setBoards([...boards, newBoard]);
      setShowForm(false);
    } catch (error) {
      console.error("Error creating board:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading boards...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto pt-20 px-4">
        {/* <div className="flex justify-between items-center mb-6 mt-4"> */}
        <h1 className="text-2xl font-bold">Boards</h1>

        <div className="max-w-6xl mx-auto px-4 pt-8 relative z-10">
          <div className="flex flex-col items-center">
            <button
              onClick={() => setShowForm(!showForm)}
              className="fixed bottom-8 right-8 p-4 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>

            {showForm && (
              <div className="fixed bottom-20 right-8 bg-[#222222] p-6 rounded-lg shadow-lg">
                <BoardsForm
                  onAddBoard={handleAddBoard}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
              {boards.length > 0 ? (
                boards.map((board, index) => (
                  <Link key={board.id} href={`/boards/${board.id}`}>
                    <div
                      className={`p-6 border rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer bg-gradient-to-br ${
                        gradientColors[index % gradientColors.length]
                      } text-white`}
                      style={{ minHeight: "150px" }}
                    >
                      <div className="flex flex-col items-center h-full justify-center">
                        <h2 className="text-xl font-semibold text-center">
                          {board.name}
                        </h2>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center text-gray-500">
                  No boards available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
