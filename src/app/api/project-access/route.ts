import { NextRequest, NextResponse } from "next/server";
import {
  createProjectAccessToken,
  getProjectAccessCookieName,
  isLockedProjectSlug,
  PROJECT_ACCESS_TTL_SECONDS,
  verifyProjectPin,
} from "@/lib/projectAccess";

interface AccessRequest {
  slug?: unknown;
  pin?: unknown;
}

export async function POST(request: NextRequest) {
  let body: AccessRequest;

  try {
    body = (await request.json()) as AccessRequest;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const pin = typeof body.pin === "string" ? body.pin.trim() : "";

  if (!isLockedProjectSlug(slug) || !/^\d{6}$/.test(pin)) {
    return NextResponse.json(
      { success: false, error: "That code didn't match. Please try again." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!verifyProjectPin(slug, pin)) {
    return NextResponse.json(
      { success: false, error: "That code didn't match. Please try again." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = createProjectAccessToken(slug);
  if (!token) {
    return NextResponse.json(
      { success: false, error: "Project access is unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const response = NextResponse.json(
    { success: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );

  response.cookies.set(getProjectAccessCookieName(slug), token, {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: PROJECT_ACCESS_TTL_SECONDS,
  });

  return response;
}
