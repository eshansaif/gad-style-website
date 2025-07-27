// // import Header from "@/src/components/layout/Header"
// import type React from "react"
// import { getCategoriesFromServer } from "@/lib/api" 
// import { Header } from "@/components/Header"
// import Footer from "@/components/Footer"
// import { ClientProviders } from "@/components/providers/ClientProviders"
// import { store } from "@/store/store"

// export default async function PublicLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   const categories = await getCategoriesFromServer()

//   console.log(categories)

//   return (
//     <div className="">
//       {/* You can pass categories to Header or use them here */}
//       <ClientProviders>
//       <Header data={categories} />

      
//         <main className="flex-1 bg-[#F9F9F7]">{children}</main>
//       </ClientProviders>

//       <Footer />

//       {/* <footer className="border-t py-6 md:py-0">
//         <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
//           <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
//             Built with Next.js 15, TypeScript, and shadcn/ui.
//           </p>
//         </div>
//       </footer> */}
//     </div>
//   )
// }



import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/src/lib/auth";
import { ClientProviders } from "@/components/providers/ClientProviders";
import "@/app/globals.css";
import { WelcomePopupProvider } from "@/components/providers/WelcomePopupProvider";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import SignInPopUp from "@/components/SignInPopUp";
// import { WelcomePopupProvider } from "../components/providers/WelcomePopupProvider";
import "yet-another-react-lightbox/styles.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
  icons: {
    icon: "/favicon.ico", // or "/favicon.png" or ".svg"
  },
};



export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // let session = null;

  try {
    // session = await getServerSession(authOptions);
  } catch (error) {
    console.error("Session error:", error);
    // Continue without session - will be handled on client side
  }

return (
    <html lang="en" suppressHydrationWarning>

      
      <head>
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon.ico" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon.ico" />
  <link rel="apple-touch-icon" sizes="180x180" href="/favicon.ico" />
  <meta name="theme-color" content="#ffffff" />
  <title>Gadget Cheap</title>
</head>

      <body className={`bg-gray-100 md:bg-white ${inter.className}`} suppressHydrationWarning>
        <ClientProviders >
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <WelcomePopupProvider>{children}</WelcomePopupProvider>
           <ScrollToTop />
           <SignInPopUp></SignInPopUp>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
