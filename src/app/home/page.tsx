"use client";

import { Button } from "@/components/ui/button";
import { PlusCircle, Star } from "lucide-react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";

export default function HomePage() {
  const { data: session } = authClient.useSession();
  const username = session?.user?.username || " ";
//need to change for format of home page
  return (
    <div className="min-h-screen bg-black">
      {/* Banner */}
      <div className="h-48 bg-[#2D88D8]" />

      <div className="max-w-6xl mx-auto px-4 -mt-20">
        <div className="space-y-8">
          {/* Profile Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/placeholder.svg"
                alt="Profile picture"
                width={100}
                height={100}
                className="rounded-full border-4 border-black"
              />
            </div>
          </div>



          {/* Image Grid with Descriptions*/}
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
                  <p className="font-semibold">{"placeholder title"/* item.name*/}</p>
                  <p className="flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" /> {"placeholder rating" /* item.rating*/}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
