// import NextAuth, { type NextAuthOptions } from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";

// export const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//         token: { label: "Token", type: "text" }, // for OTP verified session
//         customer: { label: "Customer", type: "text" }, // optional JSON data
//       },
//       async authorize(credentials) {
//         // 🟡 CASE 1: Normal login (no token yet)
//         if (!credentials?.token) {
//           if (!credentials?.email || !credentials?.password) {
//             throw new Error("Email and password are required");
//           }

//           const response = await fetch(
//             "https://www.outletexpense.xyz/api/customer-login",
//             {
//               method: "POST",
//               headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({
//                 email: credentials.email,
//                 password: credentials.password,
//                 user_id: "215",
//               }),
//             }
//           );

//           const data = await response.json();

//           if (response.ok && data.customer) {
//             // Temporarily return user data (OTP not verified yet)
//             return {
//               id: data.customer.id.toString(),
//               email: data.customer.email,
//               name: data.customer.name,
//               customer: data.customer,
//               otpPending: true,
//             };
//           }

//           throw new Error(data.message || "Invalid login credentials");
//         }

//         // 🟢 CASE 2: OTP verified — use the OTP response directly
//         if (credentials.token && credentials.customer) {
//           let customer;
//           try {
//             // Parse the customer JSON passed from frontend
//             customer = JSON.parse(credentials.customer);
//           } catch {
//             throw new Error("Invalid customer data format");
//           }

//           // ✅ Return verified session data
//           return {
//             id: customer.id.toString(),
//             email: customer.email,
//             name: customer.name,
//             customer,
//             otpPending: false,
//             accessToken: credentials.token,
//           };
//         }

//         // 🟠 CASE 3: Token only (optional fallback)
//         if (credentials.token && !credentials.customer) {
//           try {
//             const response = await fetch(
//               "https://www.outletexpense.xyz/api/public/customer-profile",
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                   Authorization: `Bearer ${credentials.token}`,
//                 },
//                 body: JSON.stringify({ user_id: "215" }),
//               }
//             );

//             const data = await response.json();

//             if (response.ok && data.customer) {
//               return {
//                 id: data.customer.id.toString(),
//                 email: data.customer.email,
//                 name: data.customer.name,
//                 customer: data.customer,
//                 otpPending: false,
//                 accessToken: credentials.token,
//               };
//             }
//             throw new Error("Invalid or expired token");
//           } catch {
//             throw new Error("OTP verification failed");
//           }
//         }

//         return null;
//       },
//     }),
//   ],

//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.customer = user.customer;
//         token.otpPending = user.otpPending || false;
//         if (user.accessToken) token.accessToken = user.accessToken;
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       session.customer = token.customer;
//       session.otpPending = token.otpPending;
//       session.accessToken = token.accessToken || null;
//       return session;
//     },
//   },

//   pages: {
//     signIn: "/?signin=false",
//   },
//   session: { strategy: "jwt" },
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        token: { label: "Token", type: "text" },
        customer: { label: "Customer", type: "text" },
      },
      async authorize(credentials) {
        // Case: login with email/password (step 1)
        if (!credentials?.token) {
          const res = await fetch(
            "https://www.outletexpense.xyz/api/customer-login",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
                user_id: "215",
              }),
            }
          );

          const data = await res.json();
          if (res.ok && data.customer) {
            // Start OTP process — return a temporary session
            return {
              id: data.customer.id,
              email: data.customer.email,
              otpPending: true,
            };
          }
          throw new Error(data.message || "Invalid credentials");
        }

        // Case: OTP verified with token
        if (credentials.token && credentials.customer) {
          const customer = JSON.parse(credentials.customer);
          return {
            id: customer.id,
            email: customer.email,
            name: customer.name,
            accessToken: credentials.token,
            customer,
            otpPending: false,
          };
        }

        throw new Error("Invalid credentials or missing fields");
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken || null;
        token.customer = user.customer || null;
        token.name = user.name || (user.customer?.name ?? null);
        token.email = user.email || (user.customer?.email ?? null);
      }
      return token;
    },
    async session({ session, token }) {
      // Fill universal session fields expected by useSession()
      session.accessToken = token.accessToken;
      session.customer = token.customer;
      session.user = {
        name: token.name,
        email: token.email,
      };
      return session;
    },
  },
  pages: { signIn: "/" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};
