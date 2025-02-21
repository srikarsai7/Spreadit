"use client";

import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignOutPage() {
  const router = useRouter();

  useEffect(() => {
    const signOut = async () => {
      try {
        await authClient.revokeSessions();
        router.push("/login"); // Redirect to login page after signing out
      } catch (error) {
        console.error("Error signing out:", error);
      }
    };

    signOut();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Signing out...</p>
    </div>
  );
}
