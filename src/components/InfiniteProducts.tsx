"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoaderCircle, Sparkles, TrendingUp } from "lucide-react";
import ProductCard from "./ProductCard";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getFeaturedCategories, getProducts } from "@/lib/api";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

const PRODUCTS_PER_PAGE = 20;

const categoryData = [
  { name: "Humidifier", discount: 50, image: "/1.png" },

  { name: "Eyewear", discount: 75, image: "/2.png" },

  { name: "Lighter", discount: 40, image: "/3.png" },

  { name: "Flashlight", discount: 15, image: "/10.jpg" },

  { name: "Toys", discount: 20, image: "/4.png" },

  { name: "Card", discount: 90, image: "/5.png" },

  { name: "Umbrella", discount: 60, image: "/6.png" },

  { name: "File", discount: 50, image: "/7.png" },

  { name: "Clock", discount: 70, image: "/8.png" },
];

export default function InfiniteProducts() {
  const [pageFetchLimit, setPageFetchLimit] = useState(5);
  const [wishlist, setWishlist] = useState(new Set());
  const [activeCategory, setActiveCategory] = useState("For you");
  const [activeCategoryId, setActiveCategoryId] = useState<number>(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const {
    isLoading,
    data: products,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage, 
  } = useInfiniteQuery({
    queryKey: ["products", "infinite", activeCategoryId],
    queryFn: async ({ pageParam = 1 }) =>
      await getProducts(pageParam, activeCategoryId),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (
        lastPage.pagination.current_page < pageFetchLimit &&
        lastPage.pagination.current_page < lastPage.pagination.last_page
      ) {
        return lastPage.pagination.current_page + 1;
      }
      return undefined;
    },
  });

  const { data: featuredCategories } = useQuery({
    queryKey: ["featured_categories"],
    queryFn: async () => getFeaturedCategories(),
  });

  const sectionRef = useRef(null);
  const tabsRef = useRef(null);
  const sentinelRef = useRef(null);
  const tabsOffset = useRef(0);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    const options = { root: null, threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        setIsSectionVisible(e.isIntersecting);
      });
    }, options);
    if (sectionRef.current) observer.observe(sectionRef.current);

    const handleScroll = () => {
      if (!isSectionVisible || !tabsRef.current) return;
      if (tabsOffset.current === 0)
        tabsOffset.current = tabsRef.current.offsetTop;
      const y = window.scrollY || document.documentElement.scrollTop;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isSectionVisible]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
  };

  const handleLoadMore = useCallback(() => {
    if (products?.pages[0].pagination.last_page > pageFetchLimit)
      setPageFetchLimit((prev) => prev + 1);
  }, [pageFetchLimit]);

  const handleWishlistToggle = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const pathname = usePathname();

  const isHomePage = pathname === "/";

  const paginatedProduct = products?.pages.flatMap((item) => item.data) || [];

  return (
    <div
      ref={sectionRef}
      className="w-full md:bg-gradient-to-br from-gray-50 to-white pb-6 sm:py-8 lg:py-10"
    >
      <div className="mx-auto ">
        <>
          {/* md:w-11/12 */}
          {isHomePage && (
            <div className="mb-6 text-center mx-auto md:w-11/12">
              <div className="mb-3 hidden md:flex items-center gap-2">
                <div className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 p-1.5 sm:p-2">
                  <Sparkles className="h-3 w-3 text-white sm:h-5 sm:w-5" />
                </div>
                <h2 className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-lg font-bold text-transparent lg:text-xl xl:text-2xl">
                  You May Also Like
                </h2>
              </div>
            </div>
          )}
        </>

        {/* ✅ Fixed Tab UI */}

        <div
          ref={tabsRef}
          className="transition-all duration-300 sticky top-20 bg-white z-10 mb-2 rounded-full shadow-xl overflow-x-hidden w-11/12 mx-auto"
        >
          <div className="p-3 md:w-full ">
            <Tabs
              value={activeCategoryId.toString()}
              onValueChange={handleCategoryChange}
              className="w-full open-sans"
            >
              <Carousel className="w-full">
                <CarouselContent className="-ml-2">
                  {/* "For You" tab */}
                  <CarouselItem className="basis-[35%]  md:basis-[20%] lg:basis-[12%] pl-2">
                    <button
                      onClick={() => setActiveCategoryId(0)}
                      className={`flex flex-col lg:flex-row items-center gap-2 rounded-full text-sm font-medium transition-all py-1 px-2 w-full cursor-pointer ${
                        activeCategoryId === 0
                          ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white font-semibold"
                          : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <Image
                        src="/9.png"
                        alt="for-you"
                        width={40}
                        height={40}
                        className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                      />
                      <h5 className="text-[11px] md:text-sm text-center">
                        For You
                      </h5>
                    </button>
                  </CarouselItem>

                  {/* Dynamic categories */}
                  {featuredCategories?.data?.map((c) => (
                    <CarouselItem
                      key={c.id}
                      className="basis-[35%] sm:basis-[25%] md:basis-[20%] lg:basis-[12%] pl-2"
                    >
                      <button
                        onClick={() => setActiveCategoryId(c.id)}
                        className={`flex flex-col lg:flex-row items-center gap-2 rounded-full text-sm font-medium transition-all py-1 px-2 w-full cursor-pointer ${
                          activeCategoryId === c.id
                            ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white  font-semibold"
                            : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {c.image_url && (
                          <Image
                            src={c.image_url}
                            alt={c.name}
                            width={35}
                            height={35}
                            className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                          />
                        )}
                        <h5 className="text-[11px] md:text-sm text-center">
                          {c.name}
                        </h5>
                      </button>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* Carousel controls */}
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </Tabs>
          </div>
        </div>

        {/* Product Grid */}
        <div
          ref={sentinelRef}
          className="md:w-11/12 mx-auto grid grid-cols-2 gap-3 gap-y-8 sm:grid-cols-3 justify-between items-center justify-items-center sm:gap-4 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-5 xl:grid-cols-6"
        >
          {isLoading && !isFetchingNextPage ? (
            <LoaderCircle
              size={40}
              className="col-span-full mx-auto mt-5 animate-spin transition-transform delay-300 text-[#1E7EF5]"
            />
          ) : paginatedProduct && paginatedProduct.length ? (
            paginatedProduct.map((p, i) => (
              <div
                key={p.id}
                className="animate-fadeInUp opacity-0"
                style={{
                  animationDelay: `${(i % PRODUCTS_PER_PAGE) * 0.05}s`,
                  animationFillMode: "forwards",
                }}
              >
                <ProductCard
                  product={p}
                  isWishlisted={wishlist.has(p.id)}
                  onWishlistToggle={handleWishlistToggle}
                />
              </div>
            ))
          ) : (
            <p className="col-span-full mx-auto">No Product Avaiable</p>
          )}
        </div>
        {isFetchingNextPage ? (
          <LoaderCircle
            size={40}
            className="mx-auto mt-5 animate-spin transition-transform delay-300 text-[#1E7EF5]"
          />
        ) : products?.pages[products?.pages?.length - 1]?.pagination
            ?.current_page < products?.pages[0]?.pagination?.last_page ? (
          <Button
            onClick={handleLoadMore}
            disabled={isFetchingNextPage}
            className="flex items-center gap-2 cursor-pointer rounded-full bg-[#1E7EF5] px-8 py-3.5 font-semibold text-white shadow-md transition-all hover:bg-[#1a6dd4] hover:shadow-lg active:scale-95 mx-auto mt-5"
          >
            <TrendingUp className="h-5 w-5" />
            Load More Products
          </Button>
        ) : (
          ""
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
