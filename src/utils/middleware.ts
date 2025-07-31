import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Define protected routes
        const protectedRoutes = [
          "/dashboard",
          "/my-account",
          "/my-orders",
          "/checkout",
          "/my-reviews",
          "/my-coupons",
          "/my-favorites",
          "/buying-request",
          "/profile",
          "/settings",
          "/ckk",
        ];

        const { pathname } = req.nextUrl;

        // Check if the current path is a protected route
        const isProtectedRoute = protectedRoutes.some((route) =>
          pathname.startsWith(route)
        );

        // If it's a protected route, check if user is authenticated
        if (isProtectedRoute) {
          return !!token;
        }

        // Allow access to non-protected routes
        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/my-account/:path*",
    "/my-orders/:path*",
    "/checkout/:path*",
    "/my-reviews/:path*",
    "/my-coupons/:path*",
    "/my-favorites/:path*",
    "/buying-request/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/ckk/:path",
  ],
};
