import BannerSection from "@/components/BannerSection";
import BigSave from "@/components/BigSave";
import Categories from "@/components/Categories";
import EventSection from "@/components/EventSection";
import Feature from "@/components/Feature";
import FlashDeals from "@/components/flash-deals/FlashDeals";
import HeroPage from "@/components/HeroPage";
import InfiniteProductWrapper from "@/components/infinite-query/infinite-product-wrapper";
import HeroLoading from "@/components/loading-pages/HeroLoading";
import { NewArrivalSkeleton } from "@/components/new-arrival/new-arrival-skeleton";
import NewArrival from "@/components/new-arrival/NewArrival";
import {
  getBannerFromServer,
  getCampaigns,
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
        slider={{ status: 500, autoPlay: 0, autoPlayInterval: 0, sliders: [] }}
        products={[]}
      />
    );
  }
}

export default async function HomePage() {
  const newArrivalsPromise = getNewArrivalsFromServer();
  const bannerData = getBannerFromServer();
  const campaignsPromise = getCampaigns();
  return (
    <div className="space-y-2">
      {/* Hero Section with Suspense */}
      <Suspense fallback={<HeroLoading />}>
        <HeroSection />
      </Suspense>
      {/* Categories Section */}
      <Categories />
      <Suspense>
        <div className="md:hidden block">
          <EventSection campaignsPromise={campaignsPromise} />
        </div>
      </Suspense>

      <Suspense fallback={<NewArrivalSkeleton />}>
        <NewArrival newArrivalPromise={newArrivalsPromise}></NewArrival>
      </Suspense>
      <Suspense>
        <BannerSection bannerPromise={bannerData} />
      </Suspense>
      <Suspense fallback={<div>Loading flash deals...</div>}>
        <FlashDeals campaignsPromise={campaignsPromise} />
      </Suspense>
      <Suspense>
        <div className="hidden md:block">
          <EventSection campaignsPromise={campaignsPromise} />
        </div>
      </Suspense>

      <Suspense fallback={<div>Loading big saves...</div>}>
        <BigSave campaignsPromise={campaignsPromise} />
      </Suspense>
      <InfiniteProductWrapper />
      <Feature></Feature>
    </div>
  );
}
