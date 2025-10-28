"use client"
import { memo } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { RelatedProduct } from "@/types/product-type"
import ProductCard from "../ProductCard"

interface RelatedProductsProps {
  products: RelatedProduct[]
  title: string
  onWishlistToggle: (productId: string) => void
  wishlist: Set<number>
}

export const RelatedProducts = memo(function RelatedProducts({
  products,
  title,
  onWishlistToggle,
  wishlist,
}: RelatedProductsProps) {

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-white border-gray-200 hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-white border-gray-200 hover:bg-gray-50"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 gap-x-6 md:gap-x-10">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              id: product.id,
              name: product.name,
              image_path: product.image_paths?.[0],
              retails_price: product.retails_price,
              discount_type : product.discount_type,
              discount : product.discount
            }}
            isWishlisted={wishlist.has(product.id)}
            onWishlistToggle={onWishlistToggle}
          />
        ))}
      </div>
    </div>
  );
})


// export const YouMayLike = memo(function YouMayLike({
//   products,
//   onWishlistToggle,
//   wishlist,
// }: Omit<RelatedProductsProps, "title">) {
//   // Function to create infinite loop of products and show only 50
//   const getInfiniteProducts = () => {
//     if (products.length === 0) return []

//     // If products length is greater than 20, show in loop
//     if (products.length > 20) {
//       const infiniteProducts = []
//       for (let i = 0; i < 50; i++) {
//         const productIndex = i % products.length
//         const product = products[productIndex]
//         infiniteProducts.push({
//           ...product,
//           // Create unique key for React while keeping original id for wishlist
//           uniqueKey: `${product.id}-${i}`,
//         })
//       }
//       return infiniteProducts
//     } else {
//       // If products length is 20 or less, show default products (no loop)
//       return products.slice(0, 50).map((product, index) => ({
//         ...product,
//         uniqueKey: `${product.id}-${index}`,
//       }))
//     }
//   }

//   const displayProducts = getInfiniteProducts()

//   return (
//     <div className="mb-8 mt-16 md:mt-0">
//       <h2 className="text-xl font-bold mb-4 text-gray-900">You May Also Like</h2>
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 gap-x-10">
//         {displayProducts.map((product) => (
//           <ProductCard
//             key={product.uniqueKey}
//             product={{
//               id: product.id, // Keep original id for wishlist functionality
//               name: product.name,
//               image_path: product.image_path,
//               retails_price: product.retails_price,
//               discount: product.discount,
//               discount_type : product.discount_type
//               // originalPrice: product.originalPrice,
//             }}
//             isWishlisted={wishlist.has(product.id)}
//             onWishlistToggle={onWishlistToggle}
//           />
//         ))}
//       </div>
//     </div>
//   )
// })
