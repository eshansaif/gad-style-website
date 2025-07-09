"use client"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, TrendingUp } from "lucide-react"
import ProductCard from "./ProductCard"

// ──────────────────────────────────────
// Helpers & constants
// ──────────────────────────────────────
const PRODUCTS_PER_PAGE = 20             // how many to add each “page”
const AUTO_LOAD_LIMIT   = 300            // auto‑scroll loads up to this many
const MOCK_COUNT        = 1000           // pool size used to fake products

const generateProducts = (count) => {
  const categories = ["Electronics", "Clothing", "Gadgets", "Books", "Sports"]
  const products = []
  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      title: `Product ${i} – ${categories[i % categories.length]}`,
      price: Math.floor(Math.random() * 500) + 20,
      originalPrice: Math.floor(Math.random() * 200) + Math.floor(Math.random() * 500) + 20,
      category: categories[i % categories.length],
      image: `https://picsum.photos/300/300?random=${i}`,
      rating: Math.floor(Math.random() * 5) + 1,
      reviews: Math.floor(Math.random() * 500) + 10,
      discount: Math.floor(Math.random() * 50) + 5,
      isNew: Math.random() > 0.7,
      isTrending: Math.random() > 0.8,
    })
  }
  return products
}

// ──────────────────────────────────────
// Component
// ──────────────────────────────────────
export default function InfiniteProducts() {
  /* ─ State ─ */
  const [allProducts]      = useState(generateProducts(MOCK_COUNT))
  const [displayedProducts, setDisplayedProducts] = useState([])
  const [wishlist, setWishlist] = useState(new Set())
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentPage,  setCurrentPage]  = useState(1)
  const [isLoading,    setIsLoading]    = useState(false)
  const [isSticky,     setIsSticky]     = useState(false)
  const [isSectionVisible, setIsSectionVisible] = useState(false)

  /* ─ Refs ─ */
  const sectionRef   = useRef(null)
  const tabsRef      = useRef(null)
  const sentinelRef  = useRef(null)           // ← NEW
  const tabsOffset   = useRef(0)

  /* ─ Derived ─ */
  const categories = ["All", ...new Set(allProducts.map((p) => p.category))]
  const shouldShowLoadMore =
    displayedProducts.length >= AUTO_LOAD_LIMIT &&
    displayedProducts.length % PRODUCTS_PER_PAGE === 0

  /* ─ Utility to slice (with infinite looping) ─ */
  const loadProducts = (page, category) => {
    const source = category === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === category)

    const start = (page - 1) * PRODUCTS_PER_PAGE
    const end   = start + PRODUCTS_PER_PAGE
    const chunk = []

    for (let i = start; i < end; i++) {
      const idx = i % source.length
      chunk.push({
        ...source[idx],
        id: `${source[idx].id}-${Math.floor(i / source.length)}-${i}`, // unique key
      })
    }
    return chunk
  }

  /* ─ Initial load ─ */
  useEffect(() => {
    setDisplayedProducts(loadProducts(1, "All"))
  }, [])

  /* ─ Auto‑loader: sentinel observer ─ */
  useEffect(() => {
    if (!sentinelRef.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0]
        const needAuto = displayedProducts.length < AUTO_LOAD_LIMIT
        if (first.isIntersecting && needAuto && !isLoading) loadMoreProducts()
      },
      { rootMargin: "400px" }          // preload a bit before it’s visible
    )
    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [displayedProducts.length, isLoading])   // re‑attach when list grows

  /* ─ Sticky tabs + section visibility logic (unchanged) ─ */
  useEffect(() => {
    const options = { root: null, threshold: 0.1 }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        setIsSectionVisible(e.isIntersecting)
        if (!e.isIntersecting) setIsSticky(false)
      })
    }, options)
    if (sectionRef.current) observer.observe(sectionRef.current)

    const handleScroll = () => {
      if (!isSectionVisible || !tabsRef.current) return
      if (tabsOffset.current === 0) tabsOffset.current = tabsRef.current.offsetTop
      const y = window.scrollY || document.documentElement.scrollTop
      setIsSticky(y >= tabsOffset.current - 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [isSectionVisible])

  /* ─ Handlers ─ */
  const loadMoreProducts = async () => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 800))   // simulate latency
    setDisplayedProducts((prev) => [
      ...prev,
      ...loadProducts(currentPage + 1, activeCategory),
    ])
    setCurrentPage((p) => p + 1)
    setIsLoading(false)
  }

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setCurrentPage(1)
    setDisplayedProducts(loadProducts(1, cat))
  }

  const handleWishlistToggle = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  /* ─ Render ─ */
  return (
    <div ref={sectionRef} className="w-full bg-gradient-to-br from-gray-50 to-white py-6 sm:py-8 lg:py-10">
      <div className="mx-auto w-11/12 px-4">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 p-1.5 sm:p-2">
              <Sparkles className="h-3 w-3 text-white sm:h-5 sm:w-5" />
            </div>
            <h2 className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-lg font-bold text-transparent lg:text-xl xl:text-2xl">
              You May Also Like
            </h2>
          </div>
        </div>

        {/* Sticky Tabs */}
        <div
          ref={tabsRef}
          className={`transition-all duration-300 ${isSticky && isSectionVisible ? "fixed inset-x-0 top-0 z-50" : "relative"}`}
        >
          <div className={`${isSticky ? "mx-auto w-11/12 px-4 pt-20 bg-white pb-5 rounded-lg" : "mb-10 sm:mb-8"}`}>
            <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
              {/* Mobile horizontally scrollable pills */}
              <div className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => handleCategoryChange(c)}
                    className={`flex-shrink-0 rounded-full px-3 py-2 text-sm font-medium transition-all ${
                      activeCategory === c
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Desktop grid tabs */}
              <TabsList className="hidden w-full grid-cols-6 rounded-2xl bg-transparent p-2 lg:grid">
                {categories.map((c) => (
                  <TabsTrigger
                    key={c}
                    value={c}
                    className="relative rounded-full px-4 py-3 text-sm font-medium transition-all duration-300 hover:bg-gray-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                  >
                    {c}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Spacer when sticky */}
        {isSticky && isSectionVisible && <div className="h-20 lg:h-24" />}

        {/* Product grids per category */}
        <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
          {categories.map((c) => (
            <TabsContent key={c} value={c} className="mt-0">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6 lg:gap-6 xl:grid-cols-6">
                {displayedProducts.map((p, i) => (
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
                ))}
              </div>

              {/* Sentinel div – triggers auto‑load until 300 products */}
              <div ref={sentinelRef} />

              {/* Manual loader after 300 products */}
              {shouldShowLoadMore && (
                <div className="mt-8 flex justify-center sm:mt-12">
                  <Button
                    disabled={isLoading}
                    onClick={loadMoreProducts}
                    className="group relative rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-2.5 font-semibold text-white shadow-lg transition-all hover:-translate-y-1 hover:from-blue-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        <span className="text-base">Loading…</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 transition-transform group-hover:scale-110" />
                        <span className="text-base">Load More Products</span>
                      </div>
                    )}
                  </Button>
                </div>
              )}

              {/* Stats */}
              {displayedProducts.length > 0 && (
                <div className="mx-1 mt-6 rounded-2xl border border-gray-200 bg-white/60 p-4 text-center shadow-sm backdrop-blur-sm sm:mx-0 sm:mt-8 sm:p-6">
                  <div className="flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-r from-blue-600 to-cyan-600" />
                      <span className="text-gray-600">
                        Showing&nbsp;
                        <span className="font-semibold text-gray-800">{displayedProducts.length}</span>&nbsp;products
                      </span>
                    </div>
                    {activeCategory !== "All" && (
                      <>
                        <div className="hidden h-4 w-1 rounded-full bg-gray-300 sm:block" />
                        <span className="text-gray-600">
                          in&nbsp;<span className="font-semibold text-blue-600">{activeCategory}</span>
                        </span>
                      </>
                    )}
                    <div className="hidden h-4 w-1 rounded-full bg-gray-300 sm:block" />
                    <span className="text-gray-600">
                      <span className="font-semibold text-green-600">{wishlist.size}</span>&nbsp;in wishlist
                    </span>
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Tailwind‑in‑JS animations */}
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
  )
}
