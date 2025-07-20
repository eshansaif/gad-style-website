// "use client"

// import { Heart, Star, ShoppingCart, Eye, Zap, TrendingUp, Sparkles } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import Image from "next/image"
// import { useState } from "react"

// export default function ProductCard({ product, isWishlisted, onWishlistToggle }) {
//   const [imageLoaded, setImageLoaded] = useState(false)
//   const [isHovered, setIsHovered] = useState(false)
//   const [isTouched, setIsTouched] = useState(false)

//   const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

//   const handleTouchStart = () => {
//     setIsTouched(true)
//     setTimeout(() => setIsTouched(false), 2000) // Hide after 2 seconds
//   }

//   return (
//     <Card
//       className="group relative overflow-hidden bg-white hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 transform hover:-translate-y-1 border-0 shadow-md hover:scale-[1.02] rounded-2xl"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       onTouchStart={handleTouchStart}
//     >
//       {/* Gradient Border Effect */}
//       <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
//       <div className="absolute inset-[1px] bg-white rounded-2xl"></div>

//       <CardContent className="relative p-0 overflow-hidden rounded-2xl">
//         {/* Image Container */}
//         <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-2xl">
//           {/* Badges */}
//           <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-20 flex flex-col gap-1 sm:gap-2">
//             {product.isNew && (
//               <div className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
//                 <Sparkles className="w-3 h-3" />
//                 NEW
//               </div>
//             )}
//             {product.isTrending && (
//               <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
//                 <TrendingUp className="w-3 h-3" />
//                 HOT
//               </div>
//             )}
//             {discountPercentage > 0 && (
//               <div className="flex items-center gap-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
//                 <Zap className="w-3 h-3" />-{discountPercentage}%
//               </div>
//             )}
//           </div>

//           {/* Wishlist Button */}
//           <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-20">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="w-8 h-8 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-0 rounded-full transition-all duration-300 hover:scale-110"
//               onClick={() => onWishlistToggle(product.id)}
//             >
//               <Heart
//                 className={`w-4 h-4 transition-all duration-300 ${
//                   isWishlisted
//                     ? "fill-red-500 text-red-500 scale-110"
//                     : "text-gray-600 hover:text-red-500 hover:scale-110"
//                 }`}
//               />
//             </Button>
//           </div>

//           {/* Product Image */}
//           <div className="relative h-40 sm:h-48 lg:h-44 xl:h-48 overflow-hidden">
//             {!imageLoaded && (
//               <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"></div>
//             )}
//             <Image
//               src={product.image || "/placeholder.svg"}
//               alt={product.title}
//               fill
//               className={`object-cover transition-all duration-700 group-hover:scale-110 ${
//                 imageLoaded ? "opacity-100" : "opacity-0"
//               }`}
//               onLoad={() => setImageLoaded(true)}
//             />

//             {/* Hover/Touch Overlay - Now works on both desktop and mobile */}
//             <div
//               className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
//                 isHovered || isTouched ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex gap-2">
//                 <Button
//                   size="sm"
//                   className="flex-1 bg-white/90 backdrop-blur-sm text-gray-800 hover:bg-white font-semibold rounded-full shadow-lg border-0 transition-all duration-300 hover:scale-105 text-xs sm:text-sm py-2 sm:py-2.5"
//                 >
//                   <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
//                   <span className="hidden sm:inline">View Product</span>
//                   <span className="sm:hidden">View</span>
//                 </Button>
//                 <Button
//                   size="sm"
//                   className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-full shadow-lg border-0 transition-all duration-300 hover:scale-105 px-3 sm:px-4"
//                 >
//                   <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Product Info */}
//         <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
//           {/* Title */}
//           <h3 className="font-semibold text-sm sm:text-base line-clamp-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-300 leading-tight min-h-[2.5rem] sm:min-h-[3rem]">
//             {product.title}
//           </h3>

//           {/* Rating & Reviews */}
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-1">
//               <div className="flex items-center gap-0.5">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className={`w-3 h-3 transition-colors duration-200 ${
//                       i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
//                     }`}
//                   />
//                 ))}
//               </div>
//               <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
//             </div>
//             <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{product.category}</div>
//           </div>

//           {/* Price Section */}
//           <div className="flex items-center justify-between">
//             <div className="flex flex-row items-center-safe sm:items-center gap-1 sm:gap-2">
//               <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
//                 ${product.price}
//               </span>
//               {product.originalPrice > product.price && (
//                 <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Shimmer Effect */}
//         <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
//       </CardContent>
//     </Card>
//   )
// }




"use client"

import { Heart } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function ProductCard({ product, isWishlisted, onWishlistToggle }) {
  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  return (
    <div className="flex-shrink-0 xl:w-52 lg:w-48 md:w-44 w-40 bg-white rounded-lg shadow-sm border border-gray-100 hover:scale-105 transition ease-in-out duration-300 cursor-pointer overflow-hidden relative">
      {/* Wishlist Icon */}
      <div className="absolute top-2 right-2 z-10">
        <Button
          variant="ghost"
          size="icon"
          className="w-7 h-7 cursor-pointer bg-white/90 backdrop-blur-sm hover:bg-white border rounded-full shadow flex justify-center items-center"
          onClick={() => onWishlistToggle(product.id)}
        >
          <Heart
            className={`w-4 h-4 transition-all duration-300 ${
              isWishlisted
                ? "fill-blue-500 text-blue-500 scale-110"
                : "text-gray-900 hover:text-blue-500 hover:scale-110"
            }`}
          />
        </Button>
      </div>

      {/* Product Image */}
      <div className="relative flex justify-center items-center xl:pt-4 pt-0">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          width={192}
          height={144}
          className="h-40 w-44 object-cover rounded-t-sm"
        />
        {/* {discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            -{discountPercentage}%
          </div>
        )} */}
      </div>

      {/* Product Details */}
      <div className="p-3">
        <h3 className="text-sm open-sans font-medium text-gray-900 mb-2 line-clamp-2 leading-tight">
          {product.title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
