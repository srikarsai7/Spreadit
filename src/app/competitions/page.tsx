"use client";

import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Upload } from "lucide-react";
import Link from "next/link";

export default function CompetitionsPage() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto pt-20 px-4 space-y-8">
        {/* Current Competition Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">
                Best Burger 2024
              </h2>
              <p className="text-white/80">
                Show us your best burger creation!
              </p>
            </div>
            <Link href="/post?competition=best-burger-2024">
              <Button className="bg-white text-purple-600 hover:bg-white/90">
                <Upload className="mr-2 h-4 w-4" />
                Submit Entry
              </Button>
            </Link>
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
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-zinc-800 p-3 rounded"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 w-6">{i + 1}</span>
                      <span className="text-white">User {i + 1}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span className="text-white">{100 - i * 5} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="global" className="mt-4">
              <div className="space-y-2 h-64 overflow-y-auto">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-zinc-800 p-3 rounded"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 w-6">{i + 1}</span>
                      <span className="text-white">Global User {i + 1}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span className="text-white">{1000 - i * 50} pts</span>
                    </div>
                  </div>
                ))}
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
            {[...Array(6)].map((_, i) => (
              <Card
                key={i}
                className="p-4 bg-zinc-900 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <h4 className="text-lg font-medium text-white mb-2">
                  Best Sandwich {2023 - i}
                </h4>
                <p className="text-zinc-400 text-sm">
                  Winner: Master Chef {i + 1}
                </p>
                <p className="text-zinc-500 text-xs mt-1">
                  December {2023 - i}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
