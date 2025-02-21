"use client";

import { Button } from "@/components/ui/button";
import { PlusCircle, Star } from "lucide-react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const username = session?.user?.username || " ";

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
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold text-white">
                  {username}
                </h1>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <PlusCircle className="h-6 w-6 text-white" />
                </Button>
              </div>
            </div>
            <Button className="bg-[#00A3FF] hover:bg-[#0088D8] text-white">
              Edit Profile
            </Button>
          </div>

          {/* Achievements */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">#1 in Overall Best Sandwich</span>
              <span className="text-gray-400 text-sm">Jan 2025</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">#4 in Best Grilled Cheese</span>
              <span className="text-gray-400 text-sm">Feb 2025</span>
            </div>
          </div>

          {/* About Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">About</h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eu
              convallis velit, id eleifend magna. Integer tempus elit orci, id
              accumsan felis faucibus sed. Suspendisse et pretium justo, et
              posuere lacus. Curabitur ultrices luctus orci
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square">
                <Image
                  src="/placeholder.svg"
                  alt={`Grid image ${i + 1}`}
                  width={300}
                  height={300}
                  className="rounded-lg object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
