// import type React from "react";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// // import { getServerSession } from "next-auth";
// // import { authOptions } from "@/src/lib/auth";
// import { ClientProviders } from "@/components/providers/ClientProviders";
// import "@/app/globals.css";
// import { WelcomePopupProvider } from "@/components/providers/WelcomePopupProvider";
// import { Header } from "@/components/Header";
// import Footer from "@/components/Footer";
// import { Suspense } from "react";
// import ScrollToTop from "@/components/ScrollToTop";
// import SignInPopUp from "@/components/SignInPopUp";
// // import { WelcomePopupProvider } from "../components/providers/WelcomePopupProvider";
// import "yet-another-react-lightbox/styles.css";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Gadget Cheap",
//   description: "A modern e-commerce application built with Next.js 15",
//   icons: {
//     icon: "/logo.png",
//   },
// };

// export default async function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   // let session = null;

//   try {
//     // session = await getServerSession(authOptions);
//   } catch (error) {
//     console.error("Session error:", error);
//     // Continue without session - will be handled on client side
//   }

//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <link rel="icon" type="image/png" href="/logo.png" sizes="32x32" />
//         <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
//         <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
//         <link rel="icon" sizes="32x32" href="/logo.png" />
//         <meta name="theme-color" content="#ffffff" />
//         <title>Gadget Cheap</title>
//       </head>

//       <body
//         className={`bg-gray-100 md:bg-white ${inter.className}`}
//         suppressHydrationWarning
//       >
//         <ClientProviders>
//           <Suspense fallback={null}>
//             <Header />
//           </Suspense>
//           <WelcomePopupProvider>{children}</WelcomePopupProvider>
//           <ScrollToTop />
//           <SignInPopUp></SignInPopUp>
//           <Footer />
//         </ClientProviders>
//       </body>
//     </html>
//   );
// }

// export const dynamic = "force-dynamic";
import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { authOptions } from "@/lib/auth";
import { ClientProviders } from "@/components/providers/ClientProviders";
import "@/app/globals.css";
import { WelcomePopupProvider } from "@/components/providers/WelcomePopupProvider";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import SignInPopUp from "@/components/SignInPopUp";
import "yet-another-react-lightbox/styles.css";
// import { getServerSession } from "next-auth";
import authSession from "@/utils/authSession";

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
  icons: {
    icon: "/logo.png",
  },
};

const getTopbarData = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/topbars/${process.env.NEXT_PUBLIC_USER_ID}`,
    {next : {revalidate : 300}}
  );
  const data = res.json();
  return data;
}

const getMenuData = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/headers/${process.env.NEXT_PUBLIC_USER_ID}`,
    { next: { revalidate: 300 } }
  );
  const data = res.json();
  return data;
}

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {



  let topbarData = null;
  let menuData = null;

  try {
    topbarData =  getTopbarData();
    menuData = getMenuData();
  } catch (error) {
    console.error("Session error:", error);
  }

  

  const session = await authSession();
  return (
    <div>
      <ClientProviders session={session}>
        <Suspense fallback={null}>
          <Header topbarData={topbarData} menuData={menuData}/>
        </Suspense>
        <WelcomePopupProvider>{children}</WelcomePopupProvider>
        <ScrollToTop />
        <SignInPopUp />
        <Footer />
      </ClientProviders>
    </div>
  );
}
