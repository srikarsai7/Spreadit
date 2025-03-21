"use client";

import { reportPost } from "@/app/actions/report";
import { reportPoll } from "@/app/actions/reportPoll";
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
import { useState } from "react";
import { toast } from "sonner";

interface ReportButtonProps {
  postId?: string;
  pollId?: string;
}

// Utility function to safely extract the error message
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return "Failed to submit report.";
}

export default function ReportButton({ postId, pollId }: ReportButtonProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReport = async () => {
    setIsSubmitting(true);
    try {
      if (postId) {
        await reportPost(postId);
      } else if (pollId) {
        await reportPoll(pollId);
      }
      toast.success("Report submitted successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-white"
          title="Report"
          disabled={isSubmitting}
        >
          <CircleAlert className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report {postId ? "Post" : "Poll"}?</DialogTitle>
          <DialogDescription>
            Help us keep our community safe and respectful by reporting{" "}
            {postId ? "posts" : "polls"} that violate our guidelines.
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
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Report"}
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}