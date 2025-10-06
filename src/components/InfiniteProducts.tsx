"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoaderCircle, Sparkles, TrendingUp } from "lucide-react";
import ProductCard from "./ProductCard";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";

const PRODUCTS_PER_PAGE = 20;
const MOCK_COUNT = 1000;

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

const generateProducts = (count) => {
  const products = [];
  for (let i = 1; i <= count; i++) {
    const category = categoryData[i % categoryData.length];
    products.push({
      id: i,
      title: `Product ${i} – ${category.name}`,
      price: Math.floor(Math.random() * 500) + 20,
      originalPrice:
        Math.floor(Math.random() * 200) + Math.floor(Math.random() * 500) + 20,
      category,
      image: `https://picsum.photos/300/300?random=${i}`,
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: Math.floor(Math.random() * 500) + 10,
      discount: Math.floor(Math.random() * 50) + 5,
      isNew: Math.random() > 0.7,
      isTrending: Math.random() > 0.8,
    });
  }
  return products;
};

export default function InfiniteProducts() {
  const [allProducts] = useState(generateProducts(MOCK_COUNT));
  const [pageFetchLimit, setPageFetchLimit] = useState(5);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [activeCategory, setActiveCategory] = useState("For you");;
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const {
    data: products,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["products", "infinite"],
    queryFn: async ({ pageParam = 1 }) => await getProducts(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.pagination.current_page < pageFetchLimit) {
        return allPages.length + 1;
      }
      return undefined;
    },
  });

  const sectionRef = useRef(null);
  const tabsRef = useRef(null);
  const sentinelRef = useRef(null);
  const tabsOffset = useRef(0);

  const categories = [
    { name: "For you", image: "/9.png" },
    ...Array.from(
      new Map(allProducts.map((p) => [p.category.name, p.category])).values()
    ),
  ];

  const loadProducts = (page, category) => {
    const source =
      category === "For you"
        ? allProducts
        : allProducts.filter((p) => p.category.name === category);

    const start = (page - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    const chunk = [];

    for (let i = start; i < end; i++) {
      const idx = i % source.length;
      chunk.push({
        ...source[idx],
        id: `${source[idx].id}-${Math.floor(i / source.length)}-${i}`,
      });
    }
    return chunk;
  };

  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasNextPage && !isFetchingNextPage)
          fetchNextPage();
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
    setDisplayedProducts(loadProducts(1, cat));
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
      <div className="mx-auto md:w-11/12">
        <>
          {isHomePage && (
            <div className="mb-6 text-center">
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
          className={`transition-all duration-300 sticky top-20 bg-white py-[6px] z-10 mb-5 rounded-full `}
        >
          <div className={`mb-0 sm:mb-8 md:w-full w-11/12 mx-auto`}>
            <Tabs
              value={activeCategory}
              onValueChange={handleCategoryChange}
              className="w-full open-sans"
            >
              {/* Mobile Scroll Tabs */}
              <div
                style={{
                  scrollbarWidth: "none" /* Firefox */,
                  msOverflowStyle: "none" /* IE 10+ */,
                }}
                className="mb-4 flex gap-4 overflow-x-auto pb-2 lg:hidden"
              >
                {categories.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => handleCategoryChange(c.name)}
                    className={`min-w-[16%] flex flex-col md:flex-row items-center gap-5 rounded-full text-sm font-medium transition-all py-2 ${
                      activeCategory === c.name
                        ? "bg-gradient-to-r from-gray-800/90 to-blue-600 text-white shadow-lg shadow-blue-500/25 font-semibold"
                        : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`flex justify-between flex-col items-center gap-2
                      `}
                    >
                      <div>
                        <Image
                          src={c.image}
                          alt={c.name}
                          width={40}
                          height={40}
                          className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                        />
                      </div>

                      <div className="leading-3.5">
                        <h5 className="md:text-sm tracking-wide text-[11px] text-center px-1 open-sans">
                          {c.name}
                        </h5>

                        <span className="text-[11px] open-sans">
                          {c.name === "For you" ? 95 : c.discount}%
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Desktop Grid Tabs */}
              <TabsList className="hidden w-full grid-cols-10 justify-between rounded-2xl bg-transparent p-2 lg:grid">
                {categories.map((c) => (
                  <TabsTrigger
                    key={c.name}
                    value={c.name}
                    className="relative flex md:flex-row justify-center flex-col items-center gap-2 rounded-full px-3 pr-4 py-1 text-sm font-medium transition-all duration-300 hover:bg-gray-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                  >
                    <Image
                      src={c.image}
                      alt={c.name}
                      width={35}
                      height={35}
                      className="rounded-full border-2 border-white object-cover"
                    />
                    {c.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Product Grid */}
        <Tabs
          value={activeCategory}
          onValueChange={handleCategoryChange}
          className="w-full"
        >
          {categories.map((c) => (
            <TabsContent key={c.name} value={c.name} className="mt-0">
              <div className="grid grid-cols-2 gap-3 gap-y-8 sm:grid-cols-3 justify-between items-center justify-items-center sm:gap-4 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-5 xl:grid-cols-6">
                {paginatedProduct && paginatedProduct.length ? (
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
                  <p>No Product Avaiable</p>
                )}
              </div>

              {isFetchingNextPage && (
                <LoaderCircle
                  size={32}
                  className="animate-spin transition mt-8 mx-auto text-[#155DFC]"
                />
              )}

              <div ref={sentinelRef} />

              {products?.pages[0].pagination.last_page > pageFetchLimit && (
                <div className="mt-8 flex justify-center sm:mt-12">
                  <Button
                    disabled={isFetchingNextPage}
                    onClick={() => {
                      handleLoadMore();
                    }}
                    className="cursor-pointer group relative rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-2.5 font-semibold text-white shadow-lg transition-all hover:-translate-y-1 hover:from-blue-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 transition-transform group-hover:scale-110" />
                      <span className="text-base">Load More Products</span>
                    </div>
                  </Button>
                </div>
              )}

              {paginatedProduct.length > 0 && (
                <div className="mx-1 mt-6 rounded-2xl border border-gray-200 bg-white/60 p-4 text-center shadow-sm backdrop-blur-sm sm:mx-0 sm:mt-8 sm:p-6">
                  <div className="flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-r from-blue-600 to-cyan-600" />
                      <span className="text-gray-600">
                        Showing&nbsp;
                        <span className="font-semibold text-gray-800">
                          {displayedProducts.length}
                        </span>
                        &nbsp;products
                      </span>
                    </div>
                    {activeCategory !== "For you" && (
                      <>
                        <div className="hidden h-4 w-1 rounded-full bg-gray-300 sm:block" />
                        <span className="text-gray-600">
                          in&nbsp;
                          <span className="font-semibold text-blue-600">
                            {activeCategory}
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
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
