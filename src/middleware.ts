import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/boards",
    "/boards/:path*",
    "/competitions",
    "/competitions/:path*",
    "/home",
    "/map",
    "/post",
    "/posts/:path*",
    "/user/:path*",
  ],
};
