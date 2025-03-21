"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  User,
  ClipboardList,
  PlusCircle,
  Tag,
  X,
  Search,
  SortAsc,
  LocateIcon,
  BarChart2,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [sortBy, setSortBy] = useState("trending");
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const searchRef = React.useRef<HTMLDivElement>(null);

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

    const urlSearchQuery = searchParams.get("search") || "";
    const urlTags = searchParams.get("tags")
      ? searchParams.get("tags")?.split(",") || []
      : [];
    const urlSortBy = searchParams.get("sortBy") || "trending";

    if (urlSearchQuery || urlTags.length > 0) {
      setIsExpanded(true);
    }

    setSearchQuery(urlSearchQuery);
    setSelectedTags(urlTags);
    setSortBy(urlSortBy);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const queryParams = new URLSearchParams();

    if (searchQuery.trim()) {
      queryParams.set("search", searchQuery.trim());
    }

    if (selectedTags.length > 0) {
      queryParams.set("tags", selectedTags.join(","));
    }

    queryParams.set("sortBy", sortBy);

    const queryString = queryParams.toString();
    router.push(`/home${queryString ? `?${queryString}` : ""}`);
    setIsExpanded(false);
  };

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!selectedTags.includes(tagInput.trim())) {
        setSelectedTags([...selectedTags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  const focusSearch = () => {
    setIsExpanded(true);
  };

  return (
    <nav className="w-full bg-red-600 text-white shadow-lg fixed top-0 z-50">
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

        <div className="flex-grow flex justify-center relative" ref={searchRef}>
          <form onSubmit={handleSearch} className="w-full max-w-md">
            <div
              className={`relative rounded-full ${
                isExpanded ? "bg-white shadow-xl" : "bg-red-700"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`flex items-center p-2 ${
                    isExpanded ? "text-gray-500" : "text-white"
                  }`}
                >
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={focusSearch}
                  className={`py-2 pr-4 w-full outline-none ${
                    isExpanded
                      ? "text-black bg-transparent"
                      : "text-white placeholder-white bg-transparent"
                  }`}
                />
              </div>

              {isExpanded && (
                <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-lg shadow-xl text-black z-50">
                  {/* Tag section */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">
                        Filter by tags
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-2">
                      {selectedTags.map((tag) => (
                        <div
                          key={tag}
                          className="flex items-center bg-red-100 text-red-800 rounded-full px-3 py-1.5 transition-all hover:bg-red-200"
                        >
                          <span className="text-sm font-medium">#{tag}</span>
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-2 text-red-800 hover:text-red-600"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                      {selectedTags.length === 0 && (
                        <span className="text-sm text-gray-500 italic">
                          No tags selected
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <Tag
                        size={16}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        placeholder="Add a tag and press Enter"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagInput}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Sort section */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <SortAsc size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">
                        Sort by
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSortBy("trending")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          sortBy === "trending"
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Trending
                      </button>
                      <button
                        type="button"
                        onClick={() => setSortBy("recent")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          sortBy === "recent"
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Most Recent
                      </button>
                      <button
                        type="button"
                        onClick={() => setSortBy("highest-rating")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          sortBy === "highest-rating"
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Highest Rating
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center"
                    >
                      <Search size={18} className="mr-2" />
                      Search
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="flex space-x-3">
          <Link
            href={username ? `/user/${username}` : "/login"}
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <User size={20} />
            <span className="hidden sm:inline">Profile</span>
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
            href="/poll"
            className="flex items-center space-x-1 p-2 hover:bg-red-700 rounded-lg"
          >
            <BarChart2 size={20} />
            <span className="hidden sm:inline">Poll</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
