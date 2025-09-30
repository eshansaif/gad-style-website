import BannerSection from "@/components/BannerSection";
import BannerMobile from "@/components/BannerMobile";
import BigSave from "@/components/BigSave";
import Categories from "@/components/Categories";
import EventSection from "@/components/EventSection";
import Feature from "@/components/Feature";
import FlashDeals from "@/components/FlashDeals";
import HeroPage from "@/components/HeroPage";
import InfiniteProducts from "@/components/InfiniteProducts";
import HeroLoading from "@/components/loading-pages/HeroLoading";
import NewArrival from "@/components/NewArrival";
import {
  getBannerFromServer,
  getNewArrivalsFromServer,
  getSlidersFromServer,
} from "@/lib/api";
import { Suspense } from "react";

async function HeroSection() {
  try {
    const sliderData = await getSlidersFromServer();
    const productsData = await getNewArrivalsFromServer();
    // console.log(productsData);
    console.log(sliderData)
    return <HeroPage slider={sliderData} products={productsData} />;
  } catch (error) {
    console.error("Failed to fetch slider data:", error);
    // Return with fallback data
    return <HeroPage slider={{ status: 500, data: [] }} />;
  }
}

export default async function HomePage() {
  const newArrivals = await getNewArrivalsFromServer();
  // const bannerData = await getBannerFromServer();

  return (
    <div className="space-y-2">
      {/* Hero Section with Suspense */}
      <Suspense fallback={<HeroLoading />}>
        <HeroSection />
      </Suspense>
      {/* Categories Section */}
      <Categories />
      <div className="md:hidden block">
        <EventSection />
      </div>
      <NewArrival newArrivals={newArrivals}></NewArrival>
      {/* <BannerSection bannerData={bannerData}></BannerSection> */}
      <FlashDeals />
      {/* <BannerMobile bannerData={bannerData}></BannerMobile> */}
      <div className="hidden md:block">
        <EventSection />
      </div>
      <BigSave></BigSave>
      <InfiniteProducts />
      <Feature></Feature>
      {/* Featured Products with Suspense */}
      {/* <Suspense fallback={<ProductsLoading />}>
        <FeaturedProducts />
      </Suspense> */}
    </div>
  );
}
