import type React from "react";
import { ClientProviders } from "@/components/providers/ClientProviders";
import authSession from "@/utils/authSession";
import { Header } from "@/components/Header";
import ProductDetailsFooter from "@/components/ProductDetailsFooter";
import { getMenuData, getTopbarData } from "@/lib/api";

export const noImage = 'https://www.outletexpense.xyz/uploads/243-MD-Akter-Hossain/1762454083.jpg'
export const userId = 215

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

   const menuData = getMenuData()
   const session = await authSession();

   
  return (
    <ClientProviders session={session}>
      <Header menuData={menuData} topbarData={topbarData}/>
      <div>{children}</div>
      <ProductDetailsFooter />
    </ClientProviders>
  );
}
