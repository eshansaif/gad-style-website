import type React from "react";
import { ClientProviders } from "@/components/providers/ClientProviders";
import authSession from "@/utils/authSession";
import { Header } from "@/components/Header";
import ProductDetailsFooter from "@/components/ProductDetailsFooter";
import { getMenuData, getTopbarData } from "@/lib/api";
import { Suspense } from "react";
import SignInPopUp from "@/components/SignInPopUp";

export const noImage =
  "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1763530083_691d5563b9ce1.jpg";
export const userId = 215;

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

type Props = {
  params: { id: string };
  children: React.ReactNode;
};

export default async function ProductLayout({ children }: Props) {
  let topbarData = null;
  try {
    topbarData = getTopbarData();
  } catch (error) {
    console.error("Session error:", error);
  }

  const menuData = getMenuData();
  const session = await authSession();
  const categories = await getCategories();

  return (
    <ClientProviders session={session}>
      <Header
        menuData={menuData}
        topbarData={topbarData}
        categories={categories}
      />
      <div>{children}</div>
      <Suspense>
        <SignInPopUp />
      </Suspense>
      <ProductDetailsFooter />
    </ClientProviders>
  );
}
