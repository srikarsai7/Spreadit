"use client";

import { Star } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 pt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((item, i) => (
            <div key={i} className="aspect-square">
              <Image
                src="/placeholder.svg"
                alt={`Grid image ${i + 1}`}
                width={300}
                height={300}
                className="rounded-lg object-cover w-full h-full"
              />
              <div className="text-white text-center mt2">
                <p className="font-semibold">
                  {"placeholder title" /* item.name*/}
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />{" "}
                  {"placeholder rating" /* item.rating*/}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
