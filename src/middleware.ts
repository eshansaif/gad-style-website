import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    if (!req.nextauth?.token) {
      const redirectUrl = new URL("/", req.url);
      redirectUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
      return NextResponse.redirect(redirectUrl);
    }
  },
  {
    pages: { signIn: "/" },
  }
);

export const config = { matcher: ["/dashboard/:path*"] };
