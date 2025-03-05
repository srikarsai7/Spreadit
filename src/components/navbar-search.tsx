"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, User, ClipboardList, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const [username, setUsername] = useState("");

  useEffect(() => {
      const fetchSession = async () => {
        try {
          const { data: session } = await authClient.getSession();
  
          if (session && session.user) {
            setUsername(session.user.username || session.user.id);
          }
        } catch (error) {
          console.error("Error fetching session:", error);
        }
      };
  
      fetchSession();
    }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (searchQuery.trim()) {
      router.push(`/home?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/home');
    }
  };

  return (
    <nav className="w-full bg-red-600 text-white shadow-lg relative z-10 flex items-center justify-center">
      <div className="flex justify-between items-center p-4 w-full">
        <div>
          <Link
            href="/home"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <Home size={20} />
            <span>Home</span>
          </Link>
        </div>

        <div className="flex-grow flex justify-center">
          <form onSubmit={handleSearch} className="w-full max-w-md">
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="p-2 rounded-lg text-black w-full"
            />
          </form>
        </div>

        {/* Rest of the Navbar remains the same */}
        <div className="flex space-x-6">
          <Link
            href={username ? `/user/${username}` : "/login"}
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link
            href="/boards"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <ClipboardList size={20} />
            <span>Boards</span>
          </Link>

          <Link
            href="/post"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <PlusCircle size={20} />
            <span>Post</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}