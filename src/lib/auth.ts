import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        try {
          const response = await fetch(
            "https://www.outletexpense.xyz/api/customer-login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
                user_id: "215", // Use string as per your API
              }),
            }
          );

          const data = await response.json();

          if (
            response.ok &&
            data.customer &&
            data.message === "Login successful"
          ) {
            return {
              id: data.customer.id.toString(),
              email: data.customer.email,
              name: data.customer.name,
              image: data.customer.image,
              accessToken: data.token,
              customer: data.customer,
            };
          }

          throw new Error("Invalid credentials");
        } catch (error) {
          console.error("Login error:", error);
          throw new Error("Authentication failed");
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.customer = user.customer;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      session.customer = token.customer as any;
      return session;
    },

  },
  pages: {
    signIn: "/?signin=false",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  // debug: process.env.NODE_ENV === "development",
};
