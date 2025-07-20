// import { ProductCard } from "@/src/components/ui/ProductCard"
// import { Button } from "@/components/ui/button"
// import { Star, Shield, Truck } from "lucide-react"
// import Link from "next/link"
// // import HeroPage from "@/components/sections/HeroPage"
// import { getNewArrivalsFromServer, getSlidersFromServer, getBannerFromServer } from "@/src/lib/api"
// import { Suspense } from "react"
// import HeroPage from "@/src/components/layout/HeroPage"
// import HeroLoading from "@/src/components/loading-pages/HeroLoading"
// import ProductsLoading from "@/src/components/loading-pages/ProductsLoading"
// import Categories from "@/src/components/layout/Categories"
// import EventSection from "@/src/components/layout/EventSection"
// import FlashDeals from "@/src/components/layout/FlashDeals"
// import InfiniteProducts from "@/src/components/layout/InfiniteProducts"
// import NewArrival from "@/src/components/layout/NewArrival"
// import BannerSection from "@/src/components/layout/BannerSection"
// import BigSave from "@/src/components/layout/BigSave"
// import Feature from "@/src/components/layout/Feature"

import BannerSection from "@/components/BannerSection"
import BannerMobile from "@/components/BannerMobile"
import BigSave from "@/components/BigSave"
import Categories from "@/components/Categories"
import EventSection from "@/components/EventSection"
import Feature from "@/components/Feature"
import FlashDeals from "@/components/FlashDeals"
import HeroPage from "@/components/HeroPage"
import InfiniteProducts from "@/components/InfiniteProducts"
import HeroLoading from "@/components/loading-pages/HeroLoading"
import NewArrival from "@/components/NewArrival"
import { getBannerFromServer, getNewArrivalsFromServer, getSlidersFromServer } from "@/lib/api"
import { Suspense } from "react"

async function HeroSection() {
  try {
    const sliderData = await getSlidersFromServer()
    const productsData = await getNewArrivalsFromServer()
    // console.log(productsData);
    return <HeroPage slider={sliderData} products={productsData} />
  } catch (error) {
    console.error("Failed to fetch slider data:", error)
    // Return with fallback data
    return <HeroPage slider={{ status: 500, data: [] }} />
  }
}


export default async function HomePage() {
    const newArrivals = await getNewArrivalsFromServer()
    const bannerData = await getBannerFromServer()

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
      <NewArrival  newArrivals={newArrivals}></NewArrival>
      <BannerSection bannerData={bannerData}></BannerSection>
      <FlashDeals />
     <BannerMobile bannerData={bannerData}></BannerMobile>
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
  )
}
