
import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/app/globals.css";

import "yet-another-react-lightbox/styles.css";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { ClientProviders } from "@/components/providers/ClientProviders";
import authSession from "@/utils/authSession";
// import { getServerSession } from "next-auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
  icons: {
    icon: "/logo.png",
  },
};

export default async function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await authSession();
  return (
    <ClientProviders session={session}>
      {/* <ProtectedRoute> */}
      <div>{children}</div>
      {/* </ProtectedRoute> */}
    </ClientProviders>
  );
}
