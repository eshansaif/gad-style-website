
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  // The Middleware function itself is mostly for advanced logic
  // like checking user roles or redirecting within authenticated routes.
  async function middleware(req) {
    // if(req.nextauth.token.accessToken){
    //  return NextResponse.redirect(req.nextUrl.pathname);
    // }
  },
  {
    // The key NextAuth configuration for the Middleware
    callbacks: {
      // This function determines if a user is "authorized" for the matched path
      authorized: ({ token }) => !!token,
    },
    // Optional: Specify the sign-in page to redirect unauthenticated users
    pages: {
        signIn: '/',
    }
  }
);

// Define which paths the middleware should run on.
export const config = {
  // Add any path you want to protect here.
  matcher: [
    "/dashboard/:path*", // Protects /dashboard and all sub-paths       // Protects the /settings page
  ],
};