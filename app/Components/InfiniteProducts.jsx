"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "./ProductCard";

// Generate mock products
const generateProducts = (count) => {
  const categories = ["Electronics", "Clothing", "Home", "Books", "Sports"];
  const products = [];

  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      title: `Product ${i} - ${categories[i % categories.length]}`,
      price: Math.floor(Math.random() * 500) + 20,
      category: categories[i % categories.length],
      image: `https://picsum.photos/300/300?random=${i}`,
      rating: Math.floor(Math.random() * 5) + 1,
    });
  }

  return products;
};

export default function InfiniteProducts() {
  const [allProducts] = useState(generateProducts(100));
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const PRODUCTS_PER_PAGE = 20;

  const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))];

  const filteredProducts =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  const loadProducts = (page, category) => {
    const products = category === "All" ? allProducts : allProducts.filter((p) => p.category === category);
    const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;

    // Always loop products infinitely
    const result = [];
    for (let i = startIndex; i < endIndex; i++) {
      const productIndex = i % products.length;
      result.push({
        ...products[productIndex],
        id: `${products[productIndex].id}-${Math.floor(i / products.length)}-${i}`,
      });
    }

    return result;
  };

  const loadMoreProducts = async () => {
    setIsLoading(true);

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newProducts = loadProducts(currentPage + 1, activeCategory);
    setDisplayedProducts((prev) => [...prev, ...newProducts]);
    setCurrentPage((prev) => prev + 1);
    setIsLoading(false);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setDisplayedProducts(loadProducts(1, category));
  };

  const handleWishlistToggle = (productId) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  // Initialize products on mount
  useEffect(() => {
    setDisplayedProducts(loadProducts(1, "All"));
  }, []);

  const shouldShowLoadMore =
    displayedProducts.length > 0 && displayedProducts.length % PRODUCTS_PER_PAGE === 0;

  return (
    <div className="container mx-auto w-11/12 py-8">
    

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">You May Also Like</h2>

        <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full cursor-pointer">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="text-sm">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {displayedProducts.map((product, index) => (
                  <ProductCard
                    key={`${product.id}-${index}`}
                    product={product}
                    isWishlisted={wishlist.has(product.id)}
                    onWishlistToggle={handleWishlistToggle}
                  />
                ))}
              </div>

              {shouldShowLoadMore && (
                <div className="flex justify-center mt-8 cursor-pointer">
                  <button onClick={loadMoreProducts} disabled={isLoading} className="px-5 text-white bg-blue-500 py-1 rounded-full cursor-pointer">
                    {isLoading ? (
                      <div className="flex justify-center items-center gap-0.5">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Loading...
                      </div>
                    ) : (
                      "Load More"
                    )}
                  </button>
                </div>
              )}

              {displayedProducts.length > 0 && (
                <div className="text-center mt-6 text-sm text-gray-500">
                  Showing {displayedProducts.length} products
                  {activeCategory !== "All" && ` in ${activeCategory}`}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
