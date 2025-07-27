"use client"

import { memo } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle, AlertCircle, ShoppingCart, Heart } from "lucide-react"
import { QuantitySelector } from "@/components/QuantitySelector"
import { formatPrice } from "@/lib/utils"
import Link from "next/link"
import { ProductData } from "@/types/product-type"

interface ProductInfoProps {
  product: ProductData
  quantity: number
  selectedColor: string
  selectedSize: string
  inCart: boolean
  inWishlist: boolean
  cartItemQuantity?: number
  onWishlistToggle: () => void
  isInWishlist: boolean
  onQuantityChange: (quantity: number) => void
  onColorChange: (colorId: string) => void
  onSizeChange: (sizeId: string) => void
  onAddToCart: () => void
  onBuyNow: () => void
}

export const ProductInfo = memo(function ProductInfo({
  product,
  quantity,
  selectedColor,
  selectedSize,
  inCart,
  inWishlist,
  cartItemQuantity,
  onQuantityChange,
  onColorChange,
   onWishlistToggle,
  isInWishlist,
  onSizeChange,
  onAddToCart,
  onBuyNow,
}: ProductInfoProps) {
  const getStockStatus = () => {
    if (product.inventory.status === "out_of_stock") return { text: "Out of Stock", color: "destructive" }
    if (product.inventory.status === "low_stock") return { text: "Low Stock", color: "warning" }
    return { text: "In Stock", color: "success" }
  }
// console.log(product);
  const stockStatus = getStockStatus()

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 md:mb-2 mb-3">
        <span className="text-xs px-2 font-medium bg-blue-600 rounded-xl text-white">New</span>
        <h1 className="text-base lg:text-lg font-semibold text-gray-900 leading-tight poppins">{product.name}</h1>
      </div>

      <div className="flex md:flex-row flex-col md:items-center gap-4 md:mb-7">
        <div className="text-sm text-gray-800">
          <span className="font-semibold">Brand:</span> <Link href='/'>{product.brand.name}</Link>
        </div>

        <hr className="w-px hidden md:block h-4 bg-gray-700 opacity-50" />
        <div className="flex items-center gap-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating.average) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">{product.rating.average}</span>
          <span className="text-sm text-gray-500">({product.rating.count.toLocaleString()} reviews)</span>
        </div>

         <hr className="w-px hidden md:block h-4 bg-gray-700 opacity-50" />

         <div className="text-sm text-gray-800">
          <span className="font-semibold">SKU:</span> <Link href='/'>FDK8SDGF345</Link>
        </div>
      </div>

      <div className="flex items-center gap-4 md:mb-5">
        <div className="flex md:items-center gap-3 items-start">
          <span className="md:text-3xl text-2xl font-bold">
          {formatPrice(product.pricing.current)}
          </span>
          <div className="flex md:flex-row md:gap-2 flex-col justify-start">
            {product.pricing.original > product.pricing.current && (
            <span className="text-base text-gray-500 line-through">{formatPrice(product.pricing.original)}</span>
          )}
          {product.pricing.discount_percentage > 0 && (
            <Badge className="text-green-700 bg-transparent font-medium text-start pl-0 hidden md:block">
              Save {formatPrice(product.pricing.original - product.pricing.current)}
            </Badge>
          )}
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between md:mt-6">
        

        <div>
          {product.variants.colors.length > 0 && (
            <div>
              <h3 className="font-medium mb-3 text-xs text-gray-900">
                <span className="font-semibold text-sm">Color:</span>{" "}
                {product.variants.colors.find((c) => c.id === selectedColor)?.name}
              </h3>
              <div className="flex gap-3">
                {product.variants.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => onColorChange(color.id)}
                    disabled={!color.available}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === color.id
                        ? "border-gray-100 ring-1 ring-blue-300 shadow-md"
                        : "border-gray-300 hover:border-blue-300"
                    } ${!color.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {!color.available && (
                      <div className="w-full h-full rounded-full bg-gray-400/50 flex items-center justify-center">
                        <div className="w-6 h-0.5 bg-gray-600 rotate-45"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Coupon Section */}
      
      <div className="bg-[linear-gradient(62deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] pr-2 ml-5 md:pl-3 pl-5 md:py-2.5 py-2 shadow-sm relative mt-10 rounded-r-sm md:w-md">
       
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="absolute md:-left-12 -left-8 md:mb-2 mb-1">
              <Image src="/gift-box (1).png" alt="logo" width={100} height={100} className="w-12 md:w-14" />
            </div>
            <div>
              <p className=" text-white text-xs font-semibold">
                Get <span className=" font-bold text-base">$15</span> off with new buyer coupon
              </p>
            </div>
          </div>
          <button className="text-gray-700 bg-[#ffffff] text-xs font-semibold rounded-full md:px-4 px-2 md:py-1.5 py-0.5 mt-0.5 border border-gray-600/60">
            Claim Now
          </button>
        </div>

         <div className="absolute md:right-32 right-24 md:top-10 top-9 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
         <div className="absolute md:right-32 right-24 md:bottom-10 bottom-9 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
      </div>

      <div className="flex md:flex-row-reverse flex-col justify-end gap-x-14 gap-y-5">
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <Badge
              variant={stockStatus.color === "success" ? "default" : "destructive"}
              className={`${
                stockStatus.color === "success"
                  ? "bg-green-100 text-green-800 hover:bg-green-200"
                  : stockStatus.color === "warning"
                    ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                    : ""
              } border-0`}
            >
              {stockStatus.color === "success" ? (
                <CheckCircle className="h-3 w-3 mr-1" />
              ) : (
                <AlertCircle className="h-3 w-3 mr-1" />
              )}
              {stockStatus.text}
            </Badge>
            {product.inventory.stock > 0 && (
              <span className="text-sm text-gray-600">{product.inventory.stock} units available</span>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-900 text-sm">Quantity:</span>
            <QuantitySelector
              value={quantity}
              onChange={onQuantityChange}
              max={Math.min(product.inventory.stock, 10)}
              disabled={product.inventory.status === "out_of_stock"}
            />
          </div>
        </div>


      <div className="flex gap-3 items-center pt-3">
        <button
      onClick={onWishlistToggle}
      className={`h-9 w-9 p-1.5 cursor-pointer transition-all border rounded-full border-gray-500 flex justify-center items-center ${
        isInWishlist ? "text-blue-700 border-blue-700" : "hover:text-blue-700"
      }`}
    >
      <Heart className={`h-5 w-5  ${isInWishlist ? "fill-current" : ""}`} />
    </button>
        <Button
          onClick={onAddToCart}
          disabled={product.inventory.status === "out_of_stock" || inCart}
          className="flex-1 text-blue-700 font-semibold rounded-sm transition duration-300 border-2 border-blue-700 hover:border-amber-50 ease-in-out hover:bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:text-white cursor-pointer bg-white"
          size="lg"
        >
          <ShoppingCart className="mr-1 h-6 w-6" />
          {inCart ? `Added (${cartItemQuantity})` : "Add to Cart"}
        </Button>
        <Button
          // onClick={onBuyNow}
          disabled={product.inventory.status === "out_of_stock"}
          variant="outline"
          className="flex-1 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200 rounded-sm hover:text-white"
          size="lg"
        >
          Buy Now
        </Button>
      </div>

      

    </div>
  )
})
