"use client"

import { memo } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle, AlertCircle, ShoppingCart, Truck, RotateCcw, Shield, Undo2, CircleCheckBig, ShieldQuestionMark, CreditCard } from "lucide-react"
import { QuantitySelector } from "@/components/QuantitySelector"
import { formatPrice } from "@/lib/utils"
import type { ProductData } from "@/types/product"
import { MdOutlineSavings } from "react-icons/md"

interface ProductInfoProps {
  product: ProductData
  quantity: number
  selectedColor: string
  selectedSize: string
  inCart: boolean
  inWishlist: boolean
  cartItemQuantity?: number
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
  onSizeChange,
  onAddToCart,
  onBuyNow,
}: ProductInfoProps) {
  const getStockStatus = () => {
    if (product.inventory.status === "out_of_stock") return { text: "Out of Stock", color: "destructive" }
    if (product.inventory.status === "low_stock") return { text: "Low Stock", color: "warning" }
    return { text: "In Stock", color: "success" }
  }

  const stockStatus = getStockStatus()

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 mb-2">
        <span className="text-xs px-2 font-medium bg-blue-600 rounded-xl text-white">New</span>
        <h1 className="text-base lg:text-lg font-semibold text-gray-900 leading-tight">{product.name}</h1>
      </div>

      <div className="flex items-center gap-4 mb-7">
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
      </div>

      <div className="flex items-center gap-4 mb-5">
        <div className="flex items-center gap-3">
          <span className="md:text-3xl text-2xl font-bold">
          {formatPrice(product.pricing.current)}
          </span>
          {product.pricing.original > product.pricing.current && (
            <span className="text-base text-gray-500 line-through">{formatPrice(product.pricing.original)}</span>
          )}
          {product.pricing.discount_percentage > 0 && (
            <Badge className="text-green-700 bg-transparent font-medium">
              Save {formatPrice(product.pricing.original - product.pricing.current)}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex items-start justify-between md:flex-row-reverse flex-col-reverse mt-6">
        <div className="flex flex-col justify-between gap-y-5">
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
                    className={`w-10 h-10 rounded-md border-2 transition-all duration-200 ${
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
      
      <div className="bg-[linear-gradient(62deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] pr-2 ml-5 pl-3 py-2.5 shadow-sm relative mt-10 rounded-r-sm">
       
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="absolute -left-12 md:mb-2 mb-1">
              <Image src="/gift-box (1).png" alt="logo" width={100} height={100} className="w-10 md:w-14" />
            </div>
            <div>
              <p className=" text-white text-sm font-semibold">
                Get <span className=" font-bold text-base">$15</span> off with new buyer coupon
              </p>
            </div>
          </div>
          <button className="text-gray-700 bg-[#ffffff] text-xs font-semibold rounded-full md:px-4 px-2 py-1.5 mt-0.5 border border-gray-600/60">
            Claim Now
          </button>
        </div>

         <div className="absolute right-32 top-10 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
         <div className="absolute right-32 bottom-10 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
      </div>

      {/* Shipping & Service Info */}
        <h1 className="font-semibold text-sm pt-4 flex items-center gap-1"><MdOutlineSavings size={18}></MdOutlineSavings> Bulk Savings</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-0">

        <div className="border px-4 py-2 rounded-md border-gray-300 flex flex-col justify-center text-sm items-center">
          <h5>Buy 1</h5>
          <span className="text-xs font-semibold">4500$ each</span>
        </div>
        
        <div className="border px-4 py-2 rounded-md border-gray-300 flex flex-col justify-center text-sm items-center">
          <h5>Buy 2</h5>
          <span className="text-xs font-semibold">4300$ each</span>
        </div>

        <div className="border px-4 py-2 rounded-md border-gray-300 flex flex-col justify-center text-sm items-center">
          <h5>Buy 3 or more</h5>
          <span className="text-xs font-semibold">4000$ each</span>
        </div>

      </div>

      <div className="flex gap-3 items-center pt-3">
        <Button
          onClick={onAddToCart}
          disabled={product.inventory.status === "out_of_stock" || inCart}
          className="flex-1 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200 rounded-sm"
          size="lg"
        >
          <ShoppingCart className="mr-1 h-6 w-6" />
          {inCart ? `Added (${cartItemQuantity})` : "Add to Cart"}
        </Button>
        <Button
          onClick={onBuyNow}
          disabled={product.inventory.status === "out_of_stock"}
          variant="outline"
          className="flex-1 border-2 border-blue-800 text-blue-800 font-semibold rounded-sm hover:text-blue-700 cursor-pointer bg-transparent"
          size="lg"
        >
          Buy Now
        </Button>
      </div>

      

    </div>
  )
})
