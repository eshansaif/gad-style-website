// import type { NextAuthOptions } from "next-auth"
// import GoogleProvider from "next-auth/providers/google"
// import CredentialsProvider from "next-auth/providers/credentials"

// export const authOptions: NextAuthOptions = {
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),
//     CredentialsProvider({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         // Demo credentials for testing
//         if (credentials?.email === "demo@example.com" && credentials?.password === "password") {
//           return {
//             id: "1",
//             email: "demo@example.com",
//             name: "Demo User",
//           }
//         }
//         return null
//       },
//     }),
//   ],
//   session: {
//     strategy: "jwt",
//   },
//   pages: {
//     signIn: "/auth/signin",
//     signUp: "/auth/signup",
//   },
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.id = user.id
//       }
//       return token
//     },
//     async session({ session, token }) {
//       if (token && session.user) {
//         session.user.id = token.id as string
//       }
//       return session
//     },
//   },
//   secret: process.env.NEXTAUTH_SECRET,
//   debug: process.env.NODE_ENV === "development",
// }




import type { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import axios from "axios"

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required")
        }

        try {
          const response = await axios.post(`${process.env.NEXT_PUBLIC_API}/customer-login`, {
            email: credentials.email,
            password: credentials.password,
            user_id: process.env.NEXT_PUBLIC_USER_ID || "188",
          })

          if (response.data && response.data.customer) {
            return {
              id: response.data.customer.id.toString(),
              email: response.data.customer.email,
              name: response.data.customer.name,
              image: response.data.customer.image,
              token: response.data.token,
              customer: response.data.customer,
            }
          }
          return null
        } catch (error: any) {
          console.error("Login error:", error.response?.data || error.message)
          throw new Error(error.response?.data?.message || "Invalid credentials")
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Handle Google sign-in
      if (account?.provider === "google" && profile) {
        try {
          // First, try to login with Google email
          const loginResponse = await axios
            .post(`${process.env.NEXT_PUBLIC_API}/customer-login`, {
              email: profile.email,
              password: "google_oauth", // Special password for Google users
              user_id: process.env.NEXT_PUBLIC_USER_ID || "188",
            })
            .catch(() => null)

          if (!loginResponse) {
            // If login fails, register the user
            const registerResponse = await axios.post(`${process.env.NEXT_PUBLIC_API}/customer-registration`, {
              first_name: profile.name?.split(" ")[0] || "",
              last_name: profile.name?.split(" ").slice(1).join(" ") || "",
              phone: "", // Google doesn't provide phone
              email: profile.email,
              password: "google_oauth", // Special password for Google users
              user_id: process.env.NEXT_PUBLIC_USER_ID || "188",
            })

            if (registerResponse.data.success) {
              // After registration, login to get the token
              const newLoginResponse = await axios.post(`${process.env.NEXT_PUBLIC_API}/customer-login`, {
                email: profile.email,
                password: "google_oauth",
                user_id: process.env.NEXT_PUBLIC_USER_ID || "188",
              })

              user.token = newLoginResponse.data.token
              user.customer = newLoginResponse.data.customer
            }
          } else {
            user.token = loginResponse.data.token
            user.customer = loginResponse.data.customer
          }
        } catch (error) {
          console.error("Google sign-in error:", error)
          return false
        }
      }
      return true
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.accessToken = user.token
        token.customer = user.customer
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
        session.accessToken = token.accessToken as string
        session.customer = token.customer as any
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
}
