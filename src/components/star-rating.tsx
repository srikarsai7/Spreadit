"use client";

import React from "react";

export default function StarRating() {
  const [rating, setRating] = React.useState(0);
  const [hover, setHover] = React.useState(0);

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className="text-2xl focus:outline-none"
          onClick={() => setRating(star)}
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
