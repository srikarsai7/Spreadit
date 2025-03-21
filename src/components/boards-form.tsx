"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BoardsFormProps {
  onAddBoard: (boardName: string) => void;
  onCancel: () => void;
}

export default function BoardsForm({ onAddBoard, onCancel }: BoardsFormProps) {
  const [newBoardName, setNewBoardName] = useState("");

  const handleAddBoard = () => {
    if (newBoardName.trim()) {
      onAddBoard(newBoardName);
      setNewBoardName("");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-[#222222]">
      <Input
        type="text"
        placeholder="Enter Board Name"
        value={newBoardName}
        onChange={(e) => setNewBoardName(e.target.value)}
        className="w-full"
      />
      <div className="flex gap-2">
        <Button onClick={handleAddBoard}>Add Board</Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
