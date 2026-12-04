import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  if (!host.startsWith("review.lpdpuom.com")) return NextResponse.next();

  const { pathname } = req.nextUrl;

  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/subject-review", req.url));
  }
  if (pathname === "/write") {
    return NextResponse.rewrite(new URL("/subject-review/write", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|luna.png|favicon.ico).*)"],
};
