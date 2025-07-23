"use client"

import { memo } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"
import type { ProductData } from "@/types/product"

interface StickyCartBarProps {
  show: boolean
  product: ProductData
  totalPrice: number
  quantity: number
  selectedBundles: string[]
  onBuyNow: () => void
  onAddToCart: () => void
}

export const StickyCartBar = memo(function StickyCartBar({
  show,
  product,
  totalPrice,
  quantity,
  selectedBundles,
  onBuyNow,
  onAddToCart,
}: StickyCartBarProps) {
  if (!show) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-lg backdrop-blur-sm">
      <div className="mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={product.media.featured_image || "/placeholder.svg"}
              alt={product.name}
              width={50}
              height={50}
              className="rounded-lg object-cover border"
            />
            <div>
              <h3 className="font-medium text-sm text-gray-900">{product.name}</h3>
              <p className="text-sm text-gray-600">Total: {formatPrice(totalPrice)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onBuyNow}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-6 shadow-lg"
            >
              Buy Now
            </Button>
            <Button
              onClick={onAddToCart}
              variant="outline"
              className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
})
