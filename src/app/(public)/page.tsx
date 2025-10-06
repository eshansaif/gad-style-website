import BannerSection from "@/components/BannerSection";
import BigSave from "@/components/BigSave";
import Categories from "@/components/Categories";
import EventSection from "@/components/EventSection";
import Feature from "@/components/Feature";
import FlashDeals from "@/components/FlashDeals";
import HeroPage from "@/components/HeroPage";
import InfiniteProduct from "@/components/infinite-query/infinite-product";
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
    return <HeroPage slider={sliderData} products={productsData?.data?.data} />;
  } catch (error) {
    console.error("Failed to fetch slider data:", error);
    // Return with fallback data
    return (
      <HeroPage
        slider={{ status: 500, autoPlay : 0,autoPlayInterval : 0,sliders: [] }}
        products={[]}
      />
    );
  }
}

export default async function HomePage() {
  const newArrivals = await getNewArrivalsFromServer();
  const bannerData = getBannerFromServer();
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
      <Suspense>
        <BannerSection bannerPromise={bannerData}/>
      </Suspense>
      <FlashDeals />
      <div className="hidden md:block">
        <EventSection />
      </div>
      <BigSave></BigSave>
      <InfiniteProduct />
      <Feature></Feature>
    </div>
  );
}
