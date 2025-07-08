// "use client"

// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Sparkles, TrendingUp, Filter } from "lucide-react"
// import ProductCard from "./ProductCard"

// // Generate mock products
// const generateProducts = (count) => {
//   const categories = ["Electronics", "Clothing", "Home", "Books", "Sports"]
//   const products = []

//   for (let i = 1; i <= count; i++) {
//     products.push({
//       id: i,
//       title: `Product ${i} - ${categories[i % categories.length]}`,
//       price: Math.floor(Math.random() * 500) + 20,
//       originalPrice: Math.floor(Math.random() * 200) + Math.floor(Math.random() * 500) + 20,
//       category: categories[i % categories.length],
//       image: `https://picsum.photos/300/300?random=${i}`,
//       rating: Math.floor(Math.random() * 5) + 1,
//       reviews: Math.floor(Math.random() * 500) + 10,
//       discount: Math.floor(Math.random() * 50) + 5,
//       isNew: Math.random() > 0.7,
//       isTrending: Math.random() > 0.8,
//     })
//   }
//   return products
// }

// export default function InfiniteProducts() {
//   const [allProducts] = useState(generateProducts(100))
//   const [displayedProducts, setDisplayedProducts] = useState([])
//   const [wishlist, setWishlist] = useState(new Set())
//   const [activeCategory, setActiveCategory] = useState("All")
//   const [currentPage, setCurrentPage] = useState(1)
//   const [isLoading, setIsLoading] = useState(false)

//   const PRODUCTS_PER_PAGE = 20

//   const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))]

//   const filteredProducts =
//     activeCategory === "All" ? allProducts : allProducts.filter((p) => p.category === activeCategory)

//   const loadProducts = (page, category) => {
//     const products = category === "All" ? allProducts : allProducts.filter((p) => p.category === category)
//     const startIndex = (page - 1) * PRODUCTS_PER_PAGE
//     const endIndex = startIndex + PRODUCTS_PER_PAGE

//     // Always loop products infinitely
//     const result = []
//     for (let i = startIndex; i < endIndex; i++) {
//       const productIndex = i % products.length
//       result.push({
//         ...products[productIndex],
//         id: `${products[productIndex].id}-${Math.floor(i / products.length)}-${i}`,
//       })
//     }
//     return result
//   }

//   const loadMoreProducts = async () => {
//     setIsLoading(true)
//     // Simulate loading delay
//     await new Promise((resolve) => setTimeout(resolve, 1000))

//     const newProducts = loadProducts(currentPage + 1, activeCategory)
//     setDisplayedProducts((prev) => [...prev, ...newProducts])
//     setCurrentPage((prev) => prev + 1)
//     setIsLoading(false)
//   }

//   const handleCategoryChange = (category) => {
//     setActiveCategory(category)
//     setCurrentPage(1)
//     setDisplayedProducts(loadProducts(1, category))
//   }

//   const handleWishlistToggle = (productId) => {
//     setWishlist((prev) => {
//       const newWishlist = new Set(prev)
//       if (newWishlist.has(productId)) {
//         newWishlist.delete(productId)
//       } else {
//         newWishlist.add(productId)
//       }
//       return newWishlist
//     })
//   }

//   // Initialize products on mount
//   useEffect(() => {
//     setDisplayedProducts(loadProducts(1, "All"))
//   }, [])

//   const shouldShowLoadMore = displayedProducts.length > 0 && displayedProducts.length % PRODUCTS_PER_PAGE === 0

//   return (
//     <div className="w-full bg-gradient-to-br from-gray-50 to-white py-6 sm:py-8 lg:py-10">
//       <div className="container mx-auto w-11/12 px-4">
//         {/* Header Section */}
//         <div className="text-center mb-6">
//           <div className="flex items-center justify-start gap-2 mb-3 sm:mb-4">
//             <div className="p-1.5 sm:p-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full">
//               <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
//             </div>
//             <h2 className="text-lg xl:text-2xl lg:text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
//               You May Also Like
//             </h2>
//           </div>
          
//         </div>

//         {/* Enhanced Tabs */}
//         <div className="mb-6 sm:mb-8 lg:mb-12">
//           <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
//             {/* Mobile Tabs - Horizontal Scroll */}
//             <div className="lg:hidden mb-4 sm:mb-6">
//               <div className="flex items-center gap-2 mb-3 sm:mb-4 px-1">
//                 <Filter className="w-4 h-4 text-gray-600" />
//                 <span className="text-sm font-medium text-gray-700">Categories</span>
//               </div>
//               <div className="flex gap-2 overflow-x-auto pb-2 px-1 scrollbar-hide">
//                 {categories.map((category) => (
//                   <button
//                     key={category}
//                     onClick={() => handleCategoryChange(category)}
//                     className={`flex-shrink-0 px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
//                       activeCategory === category
//                         ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25"
//                         : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-gray-300"
//                     }`}
//                   >
//                     {category}
//                     {activeCategory === category && (
//                       <span className="ml-2 bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
//                         {category === "All"
//                           ? allProducts.length
//                           : allProducts.filter((p) => p.category === category).length}
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Desktop Tabs */}
//             <TabsList className="hidden lg:grid w-full grid-cols-6 mb-8 bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg rounded-2xl p-2 h-auto">
//               {categories.map((category) => (
//                 <TabsTrigger
//                   key={category}
//                   value={category}
//                   className="relative text-sm font-medium py-3 px-4 rounded-xl transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/25 hover:bg-gray-50 data-[state=active]:hover:bg-gradient-to-r data-[state=active]:hover:from-blue-500 data-[state=active]:hover:to-cyan-500"
//                 >
//                   <span className="relative z-10">{category}</span>
//                   {activeCategory === category && (
//                     <span className="absolute -top-1 -right-1 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
//                       {category === "All"
//                         ? allProducts.length
//                         : allProducts.filter((p) => p.category === category).length}
//                     </span>
//                   )}
//                 </TabsTrigger>
//               ))}
//             </TabsList>

//             {/* Content */}
//             {categories.map((category) => (
//               <TabsContent key={category} value={category} className="mt-0">
//                 {/* Products Grid - Consistent across all devices */}
//                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">

//                   {displayedProducts.map((product, index) => (
//                     <div
//                       key={`${product.id}-${index}`}
//                       className="opacity-0 animate-fadeInUp"
//                       style={{
//                         animationDelay: `${(index % PRODUCTS_PER_PAGE) * 0.05}s`,
//                         animationFillMode: "forwards",
//                       }}
//                     >
//                       <ProductCard
//                         product={product}
//                         isWishlisted={wishlist.has(product.id)}
//                         onWishlistToggle={handleWishlistToggle}
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 {/* Load More Button */}
//                 {shouldShowLoadMore && (
//                   <div className="flex justify-center mt-8 sm:mt-12">
//                     <Button
//                       onClick={loadMoreProducts}
//                       disabled={isLoading}
//                       className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//                     >
//                       {isLoading ? (
//                         <div className="flex items-center gap-2">
//                           <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                           <span className="text-sm sm:text-base">Loading...</span>
//                         </div>
//                       ) : (
//                         <div className="flex items-center gap-2">
//                           <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
//                           <span className="text-sm sm:text-base">Load More Products</span>
//                         </div>
//                       )}
//                     </Button>
//                   </div>
//                 )}

//                 {/* Stats */}
//                 {displayedProducts.length > 0 && (
//                   <div className="text-center mt-6 sm:mt-8 p-4 sm:p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm mx-1 sm:mx-0">
//                     <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm">
//                       <div className="flex items-center gap-2">
//                         <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-pulse"></div>
//                         <span className="text-gray-600">
//                           Showing <span className="font-semibold text-gray-800">{displayedProducts.length}</span>{" "}
//                           products
//                         </span>
//                       </div>
//                       {activeCategory !== "All" && (
//                         <div className="flex items-center gap-2">
//                           <div className="w-1 h-4 bg-gray-300 rounded-full hidden sm:block"></div>
//                           <span className="text-gray-600">
//                             in <span className="font-semibold text-blue-600">{activeCategory}</span>
//                           </span>
//                         </div>
//                       )}
//                       <div className="flex items-center gap-2">
//                         <div className="w-1 h-4 bg-gray-300 rounded-full hidden sm:block"></div>
//                         <span className="text-gray-600">
//                           <span className="font-semibold text-green-600">{wishlist.size}</span> in wishlist
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </TabsContent>
//             ))}
//           </Tabs>
//         </div>
//       </div>

//       {/* Custom Styles */}
//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .animate-fadeInUp {
//           animation: fadeInUp 0.6s ease-out;
//         }
        
//         .scrollbar-hide {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
        
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </div>
//   )
// }



"use client"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, TrendingUp, Filter } from "lucide-react"
import ProductCard from "./ProductCard"

// Generate mock products
const generateProducts = (count) => {
  const categories = ["Electronics", "Clothing", "Home", "Books", "Sports"]
  const products = []
  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      title: `Product ${i} - ${categories[i % categories.length]}`,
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

export default function InfiniteProducts() {
  const [allProducts] = useState(generateProducts(100))
  const [displayedProducts, setDisplayedProducts] = useState([])
  const [wishlist, setWishlist] = useState(new Set())
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const [isSectionVisible, setIsSectionVisible] = useState(false)

  const sectionRef = useRef(null)
  const tabsRef = useRef(null)
  const tabsOffsetRef = useRef(0)

  const PRODUCTS_PER_PAGE = 20
  const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))]

  const filteredProducts =
    activeCategory === "All" ? allProducts : allProducts.filter((p) => p.category === activeCategory)

  const loadProducts = (page, category) => {
    const products = category === "All" ? allProducts : allProducts.filter((p) => p.category === category)
    const startIndex = (page - 1) * PRODUCTS_PER_PAGE
    const endIndex = startIndex + PRODUCTS_PER_PAGE
    // Always loop products infinitely
    const result = []
    for (let i = startIndex; i < endIndex; i++) {
      const productIndex = i % products.length
      result.push({
        ...products[productIndex],
        id: `${products[productIndex].id}-${Math.floor(i / products.length)}-${i}`,
      })
    }
    return result
  }

  const loadMoreProducts = async () => {
    setIsLoading(true)
    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const newProducts = loadProducts(currentPage + 1, activeCategory)
    setDisplayedProducts((prev) => [...prev, ...newProducts])
    setCurrentPage((prev) => prev + 1)
    setIsLoading(false)
  }

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setCurrentPage(1)
    setDisplayedProducts(loadProducts(1, category))
  }

  const handleWishlistToggle = (productId) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId)
      } else {
        newWishlist.add(productId)
      }
      return newWishlist
    })
  }

  // Initialize products and set up intersection observer + scroll listener
  useEffect(() => {
    setDisplayedProducts(loadProducts(1, "All"))

    // Intersection Observer to detect when section comes into view
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 10% of the section is visible
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setIsSectionVisible(entry.isIntersecting)

        // Reset sticky state when section goes out of view
        if (!entry.isIntersecting) {
          setIsSticky(false)
        }
      })
    }, observerOptions)

    // Start observing the section
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    // Scroll handler - only active when section is visible
    const handleScroll = () => {
      if (!isSectionVisible || !tabsRef.current) return

      // Get initial offset position when section becomes visible
      if (tabsOffsetRef.current === 0) {
        tabsOffsetRef.current = tabsRef.current.offsetTop
      }

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const shouldBeSticky = scrollTop >= tabsOffsetRef.current - 20

      if (shouldBeSticky !== isSticky) {
        setIsSticky(shouldBeSticky)
      }
    }

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true })

    // Cleanup
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [isSticky, isSectionVisible])

  // Reset tabs offset when section visibility changes
  useEffect(() => {
    if (isSectionVisible && tabsRef.current && !isSticky) {
      tabsOffsetRef.current = tabsRef.current.offsetTop
    } else if (!isSectionVisible) {
      tabsOffsetRef.current = 0
    }
  }, [isSectionVisible, isSticky])

  const shouldShowLoadMore = displayedProducts.length > 0 && displayedProducts.length % PRODUCTS_PER_PAGE === 0

  return (
    <div ref={sectionRef} className="w-full bg-gradient-to-br from-gray-50 to-white py-6 sm:py-8 lg:py-10">
      <div className="container mx-auto w-11/12 px-4">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-start gap-2 mb-3 sm:mb-4">
            <div className="p-1.5 sm:p-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full">
              <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
            </div>
            <h2 className="text-lg xl:text-2xl lg:text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              You May Also Like
            </h2>
          </div>
        </div>

        {/* Sticky Tabs Container */}
        <div
          ref={tabsRef}
          className={`transition-all duration-300 ease-in-out ${
            isSticky && isSectionVisible
              ? "fixed top-0 left-0 right-0 z-50"
              : "relative"
          }`}
        >
          <div
            className={`${isSticky ? "container mx-auto w-11/12 px-4" : ""} ${isSticky ? "pt-20" : "mb-6 sm:mb-8 lg:mb-1"}`}
          >
            <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
              {/* Mobile Tabs - Horizontal Scroll */}
              <div className="lg:hidden mb-4 sm:mb-6">
                {/* <div className="flex items-center gap-2 mb-3 sm:mb-4 px-1">
                  <Filter className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Categories</span>
                </div> */}
                <div className="flex gap-2 overflow-x-auto pb-2 px-1 scrollbar-hide">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`flex-shrink-0 px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeCategory === category
                          ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25"
                          : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {category}
                      {activeCategory === category && (
                        <span className="ml-2 bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                          {category === "All"
                            ? allProducts.length
                            : allProducts.filter((p) => p.category === category).length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop Tabs */}
              <TabsList className={`hidden lg:grid w-full grid-cols-6 backdrop-blur-sm border border-gray-200 shadow-lg rounded-2xl p-2 h-auto ${!isSticky ? "mb-8" : "mb-0"}`}>
                {categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="relative text-sm font-medium py-3 px-4 rounded-xl transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/25 hover:bg-gray-50 data-[state=active]:hover:bg-gradient-to-r data-[state=active]:hover:from-blue-500 data-[state=active]:hover:to-cyan-500"
                  >
                    <span className="relative z-10">{category}</span>
                    {activeCategory === category && (
                      <span className="absolute -top-1 -right-1 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        {category === "All"
                          ? allProducts.length
                          : allProducts.filter((p) => p.category === category).length}
                      </span>
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Spacer when tabs are sticky */}
        {isSticky && isSectionVisible && <div className="h-20 lg:h-24"></div>}

        {/* Content */}
        <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              {/* Products Grid - Consistent across all devices */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
                {displayedProducts.map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="opacity-0 animate-fadeInUp"
                    style={{
                      animationDelay: `${(index % PRODUCTS_PER_PAGE) * 0.05}s`,
                      animationFillMode: "forwards",
                    }}
                  >
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.has(product.id)}
                      onWishlistToggle={handleWishlistToggle}
                    />
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {shouldShowLoadMore && (
                <div className="flex justify-center mt-8 sm:mt-12">
                  <Button
                    onClick={loadMoreProducts}
                    disabled={isLoading}
                    className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-6 sm:px-8 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="text-sm sm:text-base">Loading...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-sm sm:text-base">Load More Products</span>
                      </div>
                    )}
                  </Button>
                </div>
              )}

              {/* Stats */}
              {displayedProducts.length > 0 && (
                <div className="text-center mt-6 sm:mt-8 p-4 sm:p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm mx-1 sm:mx-0">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-pulse"></div>
                      <span className="text-gray-600">
                        Showing <span className="font-semibold text-gray-800">{displayedProducts.length}</span> products
                      </span>
                    </div>
                    {activeCategory !== "All" && (
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-4 bg-gray-300 rounded-full hidden sm:block"></div>
                        <span className="text-gray-600">
                          in <span className="font-semibold text-blue-600">{activeCategory}</span>
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 bg-gray-300 rounded-full hidden sm:block"></div>
                      <span className="text-gray-600">
                        <span className="font-semibold text-green-600">{wishlist.size}</span> in wishlist
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Custom Styles */}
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
