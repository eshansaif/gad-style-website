import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import { ClientProviders } from "@/src/components/providers/ClientProviders";
import "./../../styles/globals.css";
import { WelcomePopupProvider } from "../components/providers/WelcomePopupProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let session = null;

  try {
    session = await getServerSession(authOptions);
  } catch (error) {
    console.error("Session error:", error);
    // Continue without session - will be handled on client side
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ClientProviders session={session}>
          <WelcomePopupProvider>{children}</WelcomePopupProvider>
        </ClientProviders>
      </body>
    </html>
  );
}
