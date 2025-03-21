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
import PfpUploadButton from "@/components/pfp-upload-button";
import { revalidatePath } from "next/cache";
import PostGrid from "@/components/post-grid";
import PollGrid from "@/components/poll-grid"; 
import Navbar from "@/components/navbar";
import Link from "next/link";

const banners = [
  ["Sandwich (Red)", "/banners/red-sandwich-banner.png"],
  ["Sandwich (Orange)", "/banners/orange-sandwich-banner.png"],
  ["Burger (Red)", "/banners/red-burger-banner.png"],
  ["Burger (Orange)", "/banners/orange-burger-banner.png"],
  ["Mix (Orange)", "/banners/orange-mix-banner.png"],
  ["Mix (Red)", "/banners/red-mix-banner.png"],
];

const pfpDecorations = [
  ["None", "border-transparent"],
  ["Gold Border", "border-yellow-500"],
  ["Blue Border", "border-blue-500"],
  ["White Border", "border-white"],
];

async function updateProfile(formData: FormData) {
  "use server";

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return;

  const bio = formData.get("bio") as string;
  const banner = formData.get("banner") as string;
  const pfpDecoration = formData.get("pfpDecoration") as string;

  await prisma.user.update({
    where: { id: session.user.id },
    data: { bio, banner, pfpDecoration },
  });

  revalidatePath("/profile");
}

export default async function ProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const { username } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return <div>Not authenticated</div>;
  }

  const user = await prisma.user.findUnique({
    where: { username: username },
    select: {
      username: true,
      image: true,
      bio: true,
      banner: true,
      pfpDecoration: true,
      writtenPosts: {
        include: {
          ratings: {
            select: {
              rating: true,
            },
          },
        },
      },
      writtenPolls: {
        include: {
          author: {
            select: {
              username: true,
              image: true,
            },
          },
          options: {
            select: {
              id: true,
              optionText: true,
              votes: {
                select: {
                  userId: true,
                },
              },
            },
          },
        },
      },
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

  const pfpLink = user.image || "/placeholder.svg";
  const bio = user.bio || "Bio not set.";
  const banner = user.banner;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black">
        {/* Banner */}
        <div className="h-48 relative">
          <Image
            src={banner}
            alt="Profile banner"
            fill
            quality={100}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-90" />
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-10">
          <div className="space-y-8">
            {/* Profile Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <Image
                  src={pfpLink}
                  alt="Profile picture"
                  width={100}
                  height={100}
                  className={"rounded-full border-4 " + user.pfpDecoration}
                />
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-semibold text-white">
                    {username}
                  </h1>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    asChild
                  >
                    <Link href="/post">
                      <PlusCircle className="h-6 w-6 text-white" />
                    </Link>
                  </Button>
                </div>
              </div>
              {session.user.username === username && (
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Edit Profile</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <form action={updateProfile}>
                        <DialogHeader>
                          <DialogTitle>Edit profile</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-6 py-6">
                          <div className="grid gap-2">
                            <Label htmlFor="profile-picture">
                              Profile Picture
                            </Label>
                            <div className="flex items-end gap-4">
                              <div className="flex items-center gap-2 w-full">
                                <PfpUploadButton></PfpUploadButton>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-2">
                            <Label htmlFor="pfpDecoration">
                              Profile Picture Decoration
                            </Label>
                            <Select
                              name="pfpDecoration"
                              defaultValue={user.pfpDecoration}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select decoration" />
                              </SelectTrigger>
                              <SelectContent>
                                {pfpDecorations.map(([name, css], index) => (
                                  <SelectItem key={index} value={css}>
                                    {name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="banner">Banner</Label>
                            <Select name="banner" defaultValue={banner}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select banner" />
                              </SelectTrigger>
                              <SelectContent>
                                {banners.map(([name, url], index) => (
                                  <SelectItem key={index} value={url}>
                                    {name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea
                              id="bio"
                              name="bio"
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
                      </form>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" asChild>
                    <a href="/signout">Sign Out</a>
                  </Button>
                </div>
              )}
            </div>

            {/* Achievements */}
            <div className="space-y-2">
              {user.badges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-white">
                  <Image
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

            
            {/* Posts Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Posts</h2>
              {user.writtenPosts.length > 0 ? (
                <PostGrid posts={user.writtenPosts} />
              ) : (
                <div className="text-white text-center">No posts yet</div>
              )}
            </div>
            {/* Polls Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Polls</h2>
              {user.writtenPolls.length > 0 ? (
                <PollGrid polls={user.writtenPolls} />
              ) : (
                <div className="text-white text-center">No polls yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
