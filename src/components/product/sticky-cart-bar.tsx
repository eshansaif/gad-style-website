"use client"

import { memo } from "react"
import Image from "next/image"
// import { Button } from "@/components/ui/button"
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
  // quantity,
  // selectedBundles,
  // onBuyNow,
  onAddToCart,
}: StickyCartBarProps) {
  if (!show) return null

  return (
    <div className="fixed md:top-20 top-12 left-0 right-0 z-[9999] bg-white border-b shadow-lg backdrop-blur-sm">
      <div className="container py-2 pt-3">
        <div className="flex items-center justify-between">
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
              className="rounded-lg object-cover border"
            />
            <div>
              <h3 className="font-medium md:text-base text-xs text-gray-900 truncate">
                {product?.name}
              </h3>
              <p className="md:text-base text-xs text-gray-600">
                {formatPrice(totalPrice)}
              </p>
            </div>
          </div>
          <div className="flex md:flex-row flex-col items-center md:gap-3 gap-2">
            <button
              // onClick={onBuyNow}
              className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white font-medium px-6 md:rounded-sm rounded-xs py-0.5 text-xs md:text-base shadow-lg open-sans md:py-1 md:px-12 cursor-pointer"
            >
              Buy Now
            </button>
            <button
              onClick={onAddToCart}
              className="border-blue-800 text-blue-800 rounded-xs text-xs py-0.5 border px-7 md:px-12 md:py-1 md:rounded-sm open-sans bg-transparent md:text-base cursor-pointer"
            >
              {inCart ? `Added` : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
})
