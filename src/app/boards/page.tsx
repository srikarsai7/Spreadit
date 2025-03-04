"use client";

import Link from "next/link";
import { useState } from "react";
import BoardsForm from "@/components/boards-form";
import Navbar from "@/components/navbar";

export default function BoardsPage() {
  const [boards, setBoards] = useState([
    { id: 1, name: "Favorites" },
    { id: 2, name: "Breakfast Sandos" },
  ]);

  const addBoard = (newBoardName: string) => {
    const newBoard = { id: boards.length + 1, name: newBoardName };
    setBoards([...boards, newBoard]);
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
