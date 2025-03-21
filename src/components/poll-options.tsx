"use client";

import { useState } from "react";

interface PollOptionsProps {
  pollId: string;
  options: {
    id: string;
    optionText: string;
    votes: { userId: string }[];
  }[];
  userId: string;
  userVote?: { userId: string }; // Allow undefined
}

export default function PollOptions({
  pollId,
  options,
  userId,
  userVote,
}: PollOptionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate total votes
  const totalVotes = options.reduce((sum, option) => sum + option.votes.length, 0);

  const handleVote = async (optionId: string) => {
    if (userVote) return; // Prevent voting if the user has already voted

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/vote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pollId,
          optionId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit vote.");
      }

      // Refresh the page to update the UI
      window.location.reload();
    } catch (error) {
      console.error("Error submitting vote:", error);
      setError("Failed to submit vote. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {options.map((option) => {
        const votePercentage =
          totalVotes > 0 ? (option.votes.length / totalVotes) * 100 : 0;

        return (
          <div key={option.id} className="w-full">
            <button
              onClick={() => handleVote(option.id)}
              disabled={!!userVote || isLoading}
              className={`w-full text-left p-4 rounded-lg transition-all ${
                userVote?.userId === userId
                  ? "bg-red-600 hover:bg-red-700" // Highlight the user's vote with red
                  : "bg-zinc-800 hover:bg-zinc-700" // Default style
              }`}
              style={{
                background: `linear-gradient(to right, ${
                  userVote?.userId === userId ? "#dc2626" : "#3f3f46" // Red color for user's vote
                } ${votePercentage}%, transparent ${votePercentage}%)`,
              }}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">
                  {option.optionText}
                </span>
                <span className="text-gray-400">
                  {option.votes.length} votes ({votePercentage.toFixed(1)}%)
                </span>
              </div>
            </button>
          </div>
        );
      })}
      {error && (
        <div className="text-red-500 text-sm mt-2">
          {error}
        </div>
      )}
      {isLoading && (
        <div className="text-gray-400 text-sm mt-2">
          Submitting vote...
        </div>
      )}
    </div>
  );
}