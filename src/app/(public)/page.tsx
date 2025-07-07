import { ProductCard } from "@/src/components/ui/ProductCard"
import { Button } from "@/components/ui/button"
import { Star, Shield, Truck } from "lucide-react"
import Link from "next/link"
// import HeroPage from "@/components/sections/HeroPage"
import { getNewArrivalsFromServer, getSlidersFromServer } from "@/src/lib/api"
import { Suspense } from "react"
import HeroPage from "@/src/components/layout/HeroPage"
import HeroLoading from "@/src/components/loading-pages/HeroLoading"
import ProductsLoading from "@/src/components/loading-pages/ProductsLoading"
import Categories from "@/src/components/layout/Categories"
import EventSection from "@/src/components/layout/EventSection"
import FlashDeals from "@/src/components/layout/FlashDeals"
import InfiniteProducts from "@/src/components/layout/InfiniteProducts"

async function HeroSection() {
  try {
    const sliderData = await getSlidersFromServer()
    const productsData = await getNewArrivalsFromServer()
    return <HeroPage slider={sliderData} products={productsData} />
  } catch (error) {
    console.error("Failed to fetch slider data:", error)
    // Return with fallback data
    return <HeroPage slider={{ status: 500, data: [] }} />
  }
}

// Server Component for Featured Products
async function FeaturedProducts() {
  try {
    const newArrivals = await getNewArrivalsFromServer()
    return (
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">New Arrivals</h2>
            <Button variant="outline" asChild>
              <Link href="/products">View All</Link>
            </Button>
          </div>

          {newArrivals?.data?.data?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals?.data?.data?.slice(0, 8).map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No new arrivals available</p>
            </div>
          )}
        </div>
      </section>
    )
  } catch (error) {
    console.error("Failed to fetch new arrivals:", error)
    return (
      <section className="py-16">
        <div className="container">
          <div className="text-center py-8">
            <p className="text-muted-foreground">Failed to load new arrivals</p>
          </div>
        </div>
      </section>
    )
  }
}

export default async function HomePage() {
  return (
    <div className="space-y-2">
      {/* Hero Section with Suspense */}
      <Suspense fallback={<HeroLoading />}>
        <HeroSection />
      </Suspense>
      {/* Categories Section */}
      <Categories />
      <EventSection />
      <FlashDeals />
      <InfiniteProducts />
      {/* Featured Products with Suspense */}
      {/* <Suspense fallback={<ProductsLoading />}>
        <FeaturedProducts />
      </Suspense> */}
    </div>
  )
}
