"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Home, User, ClipboardList, PlusCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const { data: session } = await authClient.getSession();
        
        if (session && session.user) {
          setUsername(session.user.username || session.user.id);
        }
      } catch (error) {
        console.error("Error fetching session:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 w-full bg-red-600 text-white shadow-lg z-10">
      <div className="flex justify-between items-center p-4 w-full">
        <div>
          <Link href="/home" className="flex items-center space-x-2 p-2 hover:bg-red-700 rounded-lg">
            <Home size={20} />
            <span>Home</span>
          </Link>
        </div>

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