import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// here we are configuring the make sure that the user is authenticated before accessing certain pages such as profile and the authenticated user should not be able to access the login and signup pages if they are already logged in

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPublicPath = path === "/login" || path === "/signup" || path === "/" || path === "/verifyemail";

  const token = request.cookies.get("token")?.value || "";

  if( isPublicPath && token){
    return NextResponse.redirect(new URL('/',request.nextUrl)) // here we are redirecting the user to the home page if they are already logged in and trying to access the login or signup page
  }
  if( !isPublicPath && !token){
    return NextResponse.redirect(new URL('/login', request.nextUrl)) // here we are redirecting the user to the login page if they are not logged in and trying to access a protected page
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/",
    "/login",
    "/signup",  
    "/profile",
    "/verifyemail",
    "/profile/:path*" // here we are matching all the paths that start with /profile, so that we can protect the profile page and its subpages
  ],
};
