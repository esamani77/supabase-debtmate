import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import type { JWT } from "next-auth/jwt";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        method: { type: "text" },
        target: { type: "text" },
        password: { type: "password" },
      },
      async authorize(credentials) {
        const { method, target, password } = credentials as {
          method: string;
          target: string;
          password: string;
        };

        const res = await fetch(`${process.env.API_URL}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ method, target, password }),
        });

        if (!res.ok) return null;

        const { accessToken, refreshToken, expiresIn, user } =
          await res.json();

        return {
          id: user.id as string,
          name: user.name as string,
          email: user.email as string | undefined,
          accessToken: accessToken as string,
          refreshToken: refreshToken as string,
          accessTokenExpires: Date.now() + (expiresIn as number) * 1000,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }): Promise<JWT> {
      if (user) {
        return {
          ...token,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          accessTokenExpires: user.accessTokenExpires,
        } as JWT;
      }

      if (Date.now() < (token.accessTokenExpires ?? 0)) {
        return token;
      }

      // Access token expired — refresh it
      try {
        const res = await fetch(`${process.env.API_URL}/api/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken: token.refreshToken }),
        });

        if (!res.ok) throw new Error("Refresh failed");

        const refreshed = await res.json();
        return {
          ...token,
          accessToken: refreshed.accessToken as string,
          accessTokenExpires: Date.now() + (refreshed.expiresIn as number) * 1000,
        } as JWT;
      } catch {
        return { ...token, error: "RefreshAccessTokenError" } as JWT;
      }
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.error = token.error;
      return session;
    },
  },
  pages: {
    signIn: "/en/auth/login",
  },
  session: { strategy: "jwt" },
});
