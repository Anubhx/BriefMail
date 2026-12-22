import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const destination = request.nextUrl.searchParams.get("redirect") || "/inbox";
  let url = new URL(destination, request.url);
  if (url.origin !== new URL(request.url).origin) url = new URL("/inbox", request.url);
  const response = NextResponse.redirect(url);

  // Set demo mode cookie for 24 hours
  response.cookies.set("briefmail_demo_mode", "1", {
    path: "/",
    maxAge: 60 * 60 * 24,
    sameSite: "lax",
    httpOnly: false, // accessible to client for banner detection
  });

  return response;
}
