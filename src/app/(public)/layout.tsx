import type React from "react";
import type { Metadata } from "next";
import { ClientProviders } from "@/components/providers/ClientProviders";
import "@/app/globals.css";
import { WelcomePopupProvider } from "@/components/providers/WelcomePopupProvider";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import SignInPopUp from "@/components/SignInPopUp";
import "yet-another-react-lightbox/styles.css";
import { getFooterData, getMenuData, getTopbarData } from "@/lib/api";
import Providers from "@/components/providers/Providers";

export const metadata: Metadata = {
  title: "Gadget Cheap",
  description: "A modern e-commerce application built with Next.js 15",
  icons: {
    icon: "/logo.png",
  },
};

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  let topbarData = null;
  let menuData = null;
  let footerData;

  try {
    topbarData = getTopbarData();
    menuData = getMenuData();
    footerData = getFooterData();
  } catch (error) {
    console.error("Session error:", error);
  }

  return (
    <div>
      <Providers>
        <ClientProviders>
          <Suspense fallback={null}>
            <Header topbarData={topbarData} menuData={menuData} />
          </Suspense>
          <WelcomePopupProvider>{children}</WelcomePopupProvider>
          <ScrollToTop />
          <Suspense>
            <SignInPopUp />
          </Suspense>
          <Footer footerPromise={footerData} />
        </ClientProviders>
      </Providers>
    </div>
  );
}
