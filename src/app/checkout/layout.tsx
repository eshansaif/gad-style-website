import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ClientProviders } from "@/components/providers/ClientProviders";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { Metadata } from "next";
import "yet-another-react-lightbox/styles.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gadget Cheap | Checkout",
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
  let session = null;

  try {
    session = await getServerSession(authOptions);
  } catch (error) {
    console.error("Session error (checkout layout):", error);
  }

  return (
    <html lang="en">
      <body className={`bg-gray-100 md:bg-white ${inter.className}`}>
        <ClientProviders session={session}>{children}</ClientProviders>
      </body>
    </html>
  );
}
