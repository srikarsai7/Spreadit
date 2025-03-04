"use client";

import { useParams } from "next/navigation";
import BoardForm from "@/components/board-form";
import { useState, useEffect } from "react";
import Navbar from "@/components/navbar";

export default function BoardPage() {
  const { boardId } = useParams();

  const numericBoardId = Number(boardId);

  // Placeholder for what should be fetched from database
  const [boardName, setBoardName] = useState("");

  useEffect(() => {
    // Fake fetching board name
    const storedBoards = [
      { id: 1, name: "Favorites" },
      { id: 2, name: "Breakfast Sandos" },
    ];

    const foundBoard = storedBoards.find((b) => b.id === numericBoardId);
    if (foundBoard) {
      setBoardName(foundBoard.name);
    } else {
      setBoardName("Unknown Board");
    }
  }, [numericBoardId]);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center p-6 w-full min-h-screen">
        <BoardForm boardName={boardName} />
      </div>
    </>
  );
}
