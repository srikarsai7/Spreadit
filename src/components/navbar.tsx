"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  User,
  ClipboardList,
  PlusCircle,
  LocateIcon,
  Trophy,
  BarChart2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import SearchBar from "@/components/search-bar";

export default function Navbar({
  showSearch = false,
}: {
  showSearch?: boolean;
}) {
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

  return (
    <nav className="w-full bg-red-600 text-white shadow-lg relative z-10 flex items-center justify-center">
      <div className="flex justify-between items-center px-4 py-3 w-full mx-auto">
        <div className="flex items-center">
          <Link
            href="/home"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg mr-4"
          >
            <Home size={20} />
            <span className="font-medium">Home</span>
          </Link>
        </div>

        {showSearch && <SearchBar />}

        <div className="flex space-x-3">
          <Link
            href="/competitions"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <Trophy size={20} />
            <span>Competitions</span>
          </Link>

          <Link
            href="/boards"
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <ClipboardList size={20} />
            <span className="hidden sm:inline">Boards</span>
          </Link>

          <Link
            href="/map"
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <LocateIcon size={20} />
            <span className="hidden sm:inline">Maps</span>
          </Link>

          <Link
            href="/post"
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <PlusCircle size={20} />
            <span className="hidden sm:inline">Post</span>
          </Link>

          <Link
            href={username ? `/user/${username}` : "/login"}
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <User size={20} />
            <span className="hidden sm:inline">Profile</span>
          </Link>
          <Link
            href="/poll"
            className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg"
          >
            <BarChart2 size={20} />
            <span>Poll</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
