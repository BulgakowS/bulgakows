import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
  if (request.cookies.get("lang")?.value === "uk") {
    const url = request.nextUrl.clone();
    url.pathname = "/uk";
    return NextResponse.redirect(url, {
      headers: { "Cache-Control": "private, no-store" },
    });
  }
}
export const config = { matcher: "/" };
