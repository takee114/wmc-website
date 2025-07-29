import { NextResponse } from "next/server";

export const config = {
  matcher: "/integrations/:path*",
};

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-createxyz-project-id", "f1eec7d2-960a-42d0-9b44-91f16be0d078");
  requestHeaders.set("x-createxyz-project-group-id", "0db8373d-c0ff-42cc-bd0d-a25b7c1af465");


  request.nextUrl.href = `https://www.create.xyz/${request.nextUrl.pathname}`;

  return NextResponse.rewrite(request.nextUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}