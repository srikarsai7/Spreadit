"use client";

import React from "react";

export default function StarRating({
  postId,
  existingRating,
}: {
  postId: string;
  existingRating: number;
}) {
  const [rating, setRating] = React.useState(existingRating);
  const [hover, setHover] = React.useState(0);

  const handleClick = (star: number) => async () => {
    setRating(star);

    const response = await fetch("/api/post/rate", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postId: postId,
        rating: star,
      }),
    });

    if (!response.ok) {
      const errorResponse = await response.json();
      throw new Error(
        errorResponse.message || "Failed to rate post: " + postId
      );
    }
    window.location.reload();
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className="text-2xl focus:outline-none"
          onClick={handleClick(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          <span
            className={`${
              star <= (hover || rating) ? "text-yellow-400" : "text-gray-600"
            } transition-colors duration-150`}
          >
            {star <= (hover || rating) ? "★" : "☆"}
          </span>
        </button>
      ))}
    </div>
  );
}
