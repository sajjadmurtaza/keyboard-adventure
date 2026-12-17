import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { markdownForPath, prefersMarkdown } from "@/lib/seoMarkdown";

export function middleware(request: NextRequest) {
  if (!prefersMarkdown(request.headers.get("accept"))) {
    return NextResponse.next();
  }

  const markdown = markdownForPath(request.nextUrl.pathname);
  if (!markdown) {
    return NextResponse.next();
  }

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      Link: '</llms.txt>; rel="describedby"; type="text/markdown", </sitemap.xml>; rel="index"; type="application/xml", </humans.txt>; rel="author"',
    },
  });
}

export const config = {
  matcher: [
    "/",
    "/((?!_next/|mediapipe/|dress-up/|lesson-mirror/|audio/|objects/|api/|.*\\..*).*)",
  ],
};
