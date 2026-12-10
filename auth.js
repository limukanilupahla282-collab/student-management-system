
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { authConfig } from "@/auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,

  providers: [
    Credentials({
      name: "Email and Password",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = String(credentials.email).trim().toLowerCase();
        const password = String(credentials.password);

        // First check whether this is an administrator account.
        const admin = await prisma.admin.findUnique({
          where: { email },
        });

        console.log("Login email:", email);
        console.log("Admin account found:", Boolean(admin));

        if (admin) {
          const passwordMatches = await bcrypt.compare(
            password,
            admin.password
          );

          console.log("Admin password matches:", passwordMatches);

          if (!passwordMatches) return null;

          return {
            id: String(admin.id),
            name: admin.name,
            email: admin.email,
            role: "ADMIN",
          };
        }

        // Otherwise, check for an ordinary user account.
        const user = await prisma.user.findUnique({
          where: { email },
        });

        console.log("User account found:", Boolean(user));

        if (!user) return null;

        const passwordMatches = await bcrypt.compare(
          password,
          user.password
        );

        console.log("User password matches:", passwordMatches);

        if (!passwordMatches) return null;

        return {
          id: String(user.id),
          name: user.name,
          email: user.email,
          role: "USER",
        };
      },
    }),
  ],
});
