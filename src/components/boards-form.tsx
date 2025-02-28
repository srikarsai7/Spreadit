"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BoardsFormProps {
  onAddBoard: (boardName: string) => void;
}

export default function BoardsForm({ onAddBoard }: BoardsFormProps) {
  const [newBoardName, setNewBoardName] = useState("");

  const handleAddBoard = () => {
    if (newBoardName.trim()) {
      onAddBoard(newBoardName);
      setNewBoardName("");
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Input
        type="text"
        placeholder="Enter Board Name"
        value={newBoardName}
        onChange={(e) => setNewBoardName(e.target.value)}
      />
      <Button onClick={handleAddBoard}>Add Board</Button>
    </div>
  );
}