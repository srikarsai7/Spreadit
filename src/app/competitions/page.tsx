"use client";

import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Upload } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getCompetitionByTitle,
  getCurrentCompetitionLeaderboard,
  getPastCompetitions,
  getGlobalLeaderboard,
} from "@/app/competitions/actions";
import { Competition } from "@prisma/client";

const CURRENT_COMPETITION_TITLE = "Best Grilled Cheese: March 2025";

export default function CompetitionsPage() {
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [pastCompetitions, setPastCompetitions] = useState<any[]>([]);
  const [globalLeaderboard, setGlobalLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    const fetchCompetition = async () => {
      try {
        const data = await getCompetitionByTitle(CURRENT_COMPETITION_TITLE);
        setCompetition(data);
      } catch (error) {
        console.error("Failed to fetch competition:", error);
      }
    };

    const fetchLeaderboard = async () => {
      try {
        const data = await getCurrentCompetitionLeaderboard(
          CURRENT_COMPETITION_TITLE
        );
        setLeaderboard(data);
      } catch (error) {
        console.error("Failed to fetch leaderboard:", error);
      }
    };

    const fetchPastCompetitions = async () => {
      try {
        const data = await getPastCompetitions();
        setPastCompetitions(data);
      } catch (error) {
        console.error("Failed to fetch past competitions:", error);
      }
    };

    const fetchGlobalLeaderboard = async () => {
      try {
        const data = await getGlobalLeaderboard();
        setGlobalLeaderboard(data);
      } catch (error) {
        console.error("Failed to fetch global leaderboard:", error);
      }
    };

    fetchCompetition();
    fetchLeaderboard();
    fetchPastCompetitions();
    fetchGlobalLeaderboard();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mx-auto pt-20 px-4 space-y-8">
        {/* Current Competition Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">
                {competition?.title || "No active competition"}
              </h2>
              <p className="text-white/80">
                {competition?.description ||
                  "Check back later for new competitions"}
              </p>
            </div>
            {competition && (
              <div className="flex gap-2">
                <Link href={`/competitions/${competition.id}`}>
                  <Button className="bg-white text-purple-600 hover:bg-white/90">
                    View
                  </Button>
                </Link>
                <Link href={`/post?competitionId=${competition.id}`}>
                  <Button className="bg-white text-purple-600 hover:bg-white/90">
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Entry
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </Card>

        {/* Leaderboard Section */}
        <div className="bg-zinc-900 rounded-lg p-4">
          <h3 className="text-xl font-semibold text-white mb-4">Leaderboard</h3>
          <Tabs defaultValue="competition" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="competition">Current Competition</TabsTrigger>
              <TabsTrigger value="global">Global Rankings</TabsTrigger>
            </TabsList>
            <TabsContent value="competition" className="mt-4">
              <div className="space-y-2 h-64 overflow-y-auto">
                {leaderboard.map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-zinc-800 p-3 rounded"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 w-6">{i + 1}</span>
                      <span className="text-white">{entry.username}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span className="text-white">{entry.points} pts</span>
                    </div>
                  </div>
                ))}
                {leaderboard.length === 0 && (
                  <div className="text-center text-gray-400 py-4">
                    No entries yet
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="global" className="mt-4">
              <div className="space-y-2 h-64 overflow-y-auto">
                {globalLeaderboard.map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-zinc-800 p-3 rounded"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 w-6">{i + 1}</span>
                      <span className="text-white">{entry.username}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span className="text-white">{entry.points} pts</span>
                    </div>
                  </div>
                ))}
                {globalLeaderboard.length === 0 && (
                  <div className="text-center text-gray-400 py-4">
                    No entries yet
                  </div>
                )}{" "}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Past Competitions */}
        <div className="pb-20">
          <h3 className="text-xl font-semibold text-white mb-4">
            Past Competitions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pastCompetitions.map((entry, i) => (
              <Link href={`/competitions/${entry.id}`} key={i}>
                <Card className="p-4 bg-zinc-900 hover:bg-zinc-800 transition-colors cursor-pointer">
                  <h4 className="text-lg font-medium text-white mb-2">
                    {entry.title}
                  </h4>
                  <p className="text-zinc-400 text-sm">
                    {"Winner: " + entry.winner?.username || "No winner"}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1">
                    {new Date(entry.startDate).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
