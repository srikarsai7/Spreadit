"use client";

import { reportPost } from "@/app/actions/report";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CircleAlert } from "lucide-react";

export default function ReportButton({ postId }: { postId: string }) {
  const handleReport = async () => {
    await reportPost(postId);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-white"
          title="Report"
        >
          <CircleAlert className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report Post?</DialogTitle>
          <DialogDescription>
            Help us keep our community safe and respectful by reporting posts
            that violate our guidelines.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2 mt-4">
          <DialogClose asChild>
            <Button variant="outline" className="text-gray-500">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              className="bg-red-500 hover:bg-red-600 text-gray-50"
              onClick={handleReport}
            >
              Report
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
