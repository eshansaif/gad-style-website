
import type React from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "@/app/globals.css";

const poppins = Poppins({
   subsets: ["latin"],
   weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
  });

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
  icons: {
    icon: "/logo.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/logo.png" sizes="32x32" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" sizes="32x32" href="/logo.png" />
        <meta name="theme-color" content="#ffffff" />
        <title>Gadget Cheap</title>
      </head>
      <body
        className={`bg-gray-100 md:bg-white ${poppins.className}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
