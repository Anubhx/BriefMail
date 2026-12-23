import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const destination = request.nextUrl.searchParams.get("redirect") || "/demo";
  let url = new URL(destination, request.url);
  if (url.origin !== new URL(request.url).origin) url = new URL("/demo", request.url);
  const response = NextResponse.redirect(url);

  // Clear demo mode cookie
  response.cookies.set("briefmail_demo_mode", "", {
    path: "/",
    maxAge: 0,
    sameSite: "lax",
  });

  return response;
}
