
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

export const proxy = auth((request) => {
  const isAdmin = request.auth?.user?.role === "ADMIN";

  if (!isAdmin) {
    const destination = request.auth
      ? "/"
      : "/login";

    return Response.redirect(
      new URL(destination, request.nextUrl)
    );
  }
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
