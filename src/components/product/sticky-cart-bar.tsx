"use client"

import { memo } from "react"
import Image from "next/image"
import { formatPrice } from "@/lib/utils"
import { ProductDetails } from "@/app/(products)/products/[id]/DetailsWrapper"
import { noImage } from "@/app/(products)/products/[id]/layout"

interface StickyCartBarProps {
  show: boolean
  product: ProductDetails
  totalPrice: number
  inCart: boolean
  quantity: number
  selectedBundles: string[]
  onBuyNow: () => void
  onAddToCart: () => void
}

export const StickyCartBar = memo(function StickyCartBar({
  show,
  product,
  totalPrice,
  inCart,
  onAddToCart,
}: StickyCartBarProps) {
  if (!show) return null

  return (
    <div className="hidden md:block fixed top-20 left-0 right-0 z-40 bg-white border-b shadow-lg backdrop-blur-sm">
      <div className="container py-3 px-4">
        <div className="flex items-center justify-between gap-4">
          {/* Product Info */}
          <div className="flex items-center gap-4">
            <Image
              src={
                product?.product_item_id
                  ? product.items_values.find((v) => v.id === product.product_item_id)
                      .images[0]
                  : product.images[0] || noImage
              }
              alt={product?.name}
              width={50}
              height={50}
              className="rounded-lg object-cover border flex-shrink-0"
            />
            <div className="flex flex-col overflow-hidden">
              <h3 className="font-medium text-gray-900 truncate text-base">
                {product?.name}
              </h3>
              <p className="text-gray-600 text-sm">{formatPrice(totalPrice)}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button
              // onClick={onBuyNow}
              className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white font-medium py-2 px-12 rounded-md text-base shadow-lg open-sans cursor-pointer"
            >
              Buy Now
            </button>
            <button
              onClick={onAddToCart}
              className="border border-blue-800 text-blue-800 rounded-md py-2 px-12 text-base open-sans bg-transparent cursor-pointer"
            >
              {inCart ? "Added" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})
