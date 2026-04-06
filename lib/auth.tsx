import type { NextAuthConfig } from "next-auth";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Yahan apna user verification logic daalo
        // Example:
        // const user = await db.user.findUnique({ where: { email: credentials.email } });
        // if (!user) return null;
        // const isValid = await bcrypt.compare(credentials.password, user.password);
        // return isValid ? user : null;
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth",
    error: "/auth",
  },
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
    async session({ session, token }) {
      if (token?.sub) session.user.id = token.sub;
      return session;
    },
    async jwt({ token, user }) {
      if (user) token.sub = user.id;
      return token;
    },
  },
};

// ✅ handlers, auth, signIn, signOut — sab export ho rahe hain
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);