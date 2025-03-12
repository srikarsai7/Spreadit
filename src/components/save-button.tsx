"use client";

import { Bookmark } from "lucide-react";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Board } from "@prisma/client";
import { updatePostInBoard } from "@/app/actions/board";

interface BoardWithPosts extends Board {
  posts: { id: string }[];
}

interface SaveButtonProps {
  boards: BoardWithPosts[];
  postId: string;
}

export default function SaveButton({ boards, postId }: SaveButtonProps) {
  const [checkedBoards, setCheckedBoards] = React.useState<{
    [key: string]: boolean;
  }>(() => {
    const initialState: { [key: string]: boolean } = {};
    boards.forEach((board) => {
      initialState[board.id] = board.posts.some((post) => post.id === postId);
    });
    return initialState;
  });

  const handleCheckedChange = async (boardId: string, checked: boolean) => {
    setCheckedBoards((prev) => ({
      ...prev,
      [boardId]: checked,
    }));

    await updatePostInBoard(boardId, postId, checked);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="text-white">
          <Bookmark className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Save Post</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {boards.map((board) => (
          <DropdownMenuCheckboxItem
            key={board.id}
            checked={checkedBoards[board.id] || false}
            onCheckedChange={(checked) =>
              handleCheckedChange(board.id, checked)
            }
          >
            {board.name}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
