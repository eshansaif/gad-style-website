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

// Server-side data fetch
async function getCategories() {
  const res = await fetch(
    "https://www.outletexpense.xyz/api/v1/public/categories?user_id=215",
    {
      next: { revalidate: 3600 }, // optional caching
    }
  );

  if (!res.ok) throw new Error("Failed to fetch categories");

  const json = await res.json();
  // Depending on real API structure, maybe json.data instead
  return json.data || [];
}
async function getPopupBanner() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/public/popups/${process.env.NEXT_PUBLIC_USER_ID}`,
    // {
    //   next: { revalidate: 3600 }, // optional caching
    // }
  );

  if (!res.ok) throw new Error("Failed to fetch categories");

  const json = await res.json();
  // Depending on real API structure, maybe json.data instead
  return json.data || [];
}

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
  const categories = await getCategories();
  const popupBanner = await getPopupBanner();

  return (
    <div>
      <Providers>
        <ClientProviders>
          <Suspense fallback={null}>
            <Header
              topbarData={topbarData}
              menuData={menuData}
              categories={categories}
            />
          </Suspense>
          <WelcomePopupProvider popupBanner={popupBanner}>{children}</WelcomePopupProvider>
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
