import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { INDUSTRIES } from "@/data/industries";

const VALID_SLUGS = new Set(INDUSTRIES.map((industry) => industry.slug));

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/industries/")) {
    const slug = pathname.slice("/industries/".length).replace(/\/$/, "");
    if (!slug || slug.includes("/") || !VALID_SLUGS.has(slug)) {
      return NextResponse.rewrite(new URL("/not-found", request.url), {
        status: 404,
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/industries/:path*",
};

