import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getProjectAccessCookieName,
  isLockedProjectSlug,
  verifyProjectAccessToken,
} from "@/lib/projectAccess";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

interface MediaRouteParams {
  params: Promise<{
    slug: string;
    path: string[];
  }>;
}

export async function GET(
  _request: NextRequest,
  { params }: MediaRouteParams
) {
  const { slug, path: mediaParts } = await params;
  if (!isLockedProjectSlug(slug) || !mediaParts?.length) {
    return new NextResponse(null, { status: 404 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(getProjectAccessCookieName(slug))?.value;
  if (!verifyProjectAccessToken(slug, token)) {
    return new NextResponse(null, { status: 404 });
  }

  const privateRoot = path.resolve(process.cwd(), "private-assets", "figma", slug);
  const requestedFile = path.resolve(privateRoot, ...mediaParts);
  if (
    requestedFile !== privateRoot &&
    !requestedFile.startsWith(`${privateRoot}${path.sep}`)
  ) {
    return new NextResponse(null, { status: 404 });
  }

  try {
    const file = await readFile(requestedFile);
    const extension = path.extname(requestedFile).toLowerCase();
    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": CONTENT_TYPES[extension] || "application/octet-stream",
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse(null, { status: 404 });
  }
}
