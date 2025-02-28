import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return <div>Not authenticated</div>;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      username: true,
      image: true,
      bio: true,
      badges: {
        select: {
          iconUrl: true,
          name: true,
          awardedAt: true,
        },
        orderBy: {
          awardedAt: "desc",
        },
      },
    },
  });

  if (!user) {
    return <div>Error getting user</div>; // TODO: Redirect to actual error page
  }

  const username = user.username || " ";
  const pfpLink = user.image || "/placeholder.svg";
  const bio = user.bio || "Bio not set.";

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
                src={pfpLink}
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
            <Dialog>
              <DialogTrigger asChild>
                <Button>Edit Profile</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit profile</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="picture-decoration">
                      Profile Picture Decoration
                    </Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select decoration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="gold">Gold Border</SelectItem>
                        <SelectItem value="rainbow">Rainbow Border</SelectItem>
                        <SelectItem value="animated">
                          Animated Border
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="profile-picture">Profile Picture</Label>
                    <div className="flex items-end gap-4">
                      <div className="relative h-20 w-20">
                        <Image
                          src={pfpLink}
                          alt="Profile preview"
                          height="80"
                          width="80"
                          className="rounded-full object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-2 w-full">
                        <Input
                          id="profile-picture"
                          type="file"
                          accept="image/*"
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="banner">Banner</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select banner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default Blue</SelectItem>
                        <SelectItem value="gradient">Gradient Blue</SelectItem>
                        <SelectItem value="dark">Dark Theme</SelectItem>
                        <SelectItem value="custom">Custom Color</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      defaultValue={bio}
                      className="resize-none"
                    />
                  </div>

                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="submit">Save</Button>
                    </DialogClose>
                  </DialogFooter>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Achievements */}
          <div className="space-y-2">
            {user.badges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2 text-white">
                <img
                  src={badge.iconUrl}
                  alt={badge.name}
                  width={20}
                  height={20}
                  className="text-yellow-400"
                />
                <span className="font-medium">{badge.name}</span>
                <span className="text-gray-400 text-sm">
                  {format(new Date(badge.awardedAt), "MMM yyyy")}
                </span>
              </div>
            ))}
          </div>

          {/* About Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">About</h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl">{bio}</p>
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
