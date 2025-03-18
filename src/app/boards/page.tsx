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
    "from-blue-50 to-purple-50",
    "from-green-50 to-yellow-50",
    "from-pink-50 to-red-50",
    "from-indigo-50 to-blue-50",
    "from-teal-50 to-cyan-50",
    "from-orange-50 to-amber-50",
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
      <div className="min-h-screen bg-black">
   
        <div className="h-48 relative">
          <Image
            src="/banners/red-sandwich-banner.png"
            alt="Banner"
            fill
            quality={100}
            className="object-cover"
          />
        
          <div className="absolute bottom-4 left-96">
            <h1 className="text-4xl font-bold text-white drop-shadow-md">Boards</h1>
          </div>
        </div>

     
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
              <div className="fixed bottom-20 right-8 bg-white p-6 rounded-lg shadow-lg">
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
                      }`}
                      style={{ minHeight: "150px" }}
                    >
                      <div className="flex flex-col items-center h-full justify-center">
                       
                        <h2 className="text-xl font-semibold text-center text-gray-800">
                          {board.name}
                        </h2>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center text-gray-500">No boards available.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
