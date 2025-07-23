"use client"
import { memo } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import type { ProductData } from "@/types/product"

interface BundleProductsProps {
  bundles: ProductData["bundles"]
  selectedBundles: string[]
  bundleQuantities: { [key: string]: number }
  totalPrice: number
  totalSavings: number
  onBundleToggle: (bundleId: string) => void
  onBundleQuantityChange: (bundleId: string, quantity: number) => void
  currentProduct?: {
    id: string
    name: string
    price: number
    image?: string
  }
}

export const BundleProducts = memo(function BundleProducts({
  bundles,
  selectedBundles,
  bundleQuantities,
  totalPrice,
  totalSavings,
  onBundleToggle,
  onBundleQuantityChange,
  currentProduct,
}: BundleProductsProps) {
  if (!bundles || bundles.length === 0) return null

  const selectedCount = selectedBundles.length + (currentProduct ? 1 : 0)

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-xl font-semibold mb-6 text-gray-900">Bought Together</h3>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Products Display */}
        <div className="flex-1">
          <div className="flex items-center justify-around gap-4 flex-wrap">
            {/* Current Product */}
            {currentProduct && (
              <>
                <div className="flex flex-col items-center bg-gray-50 rounded-lg p-4 min-w-20">
                  <div className="relative mb-3">
                    <Image
                      src={currentProduct.image || "/placeholder.svg?height=120&width=120"}
                      alt={currentProduct.name}
                      width={120}
                      height={120}
                      className="rounded-lg object-cover"
                    />
                  </div>
                  <h4 className="font-medium text-start text-sm mb-2 line-clamp-2">{currentProduct.name}</h4>
                  <p className="font-semibold text-gray-900">{formatPrice(currentProduct.price)}</p>
                </div>

                {bundles.length > 0 && (
                  <div className="flex items-center justify-center">
                    <Plus className="h-5 w-5 text-gray-400" />
                  </div>
                )}
              </>
            )}

            {/* Bundle Products */}
            {bundles.map((bundle, index) => (
              <div key={bundle.id} className="flex items-center gap-4">
                <div
                  className={`flex flex-col items-start bg-gray-50 rounded-lg p-4 min-w-20 relative border border-gray-300 transition-opacity duration-200 ${
                    selectedBundles.includes(bundle.id) ? "opacity-100" : "opacity-60"
                  }`}
                >
                  {/* Discount Badge */}
                  {bundle.original_price > bundle.price && (
                    <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                      -{Math.round(((bundle.original_price - bundle.price) / bundle.original_price) * 100)}%
                    </div>
                  )}

                  <div className="relative mb-3 w-full mx-auto flex flex-col justify-center items-center min-w-20 justify-items-center">
                    <Image
                      src={bundle.image || "/placeholder.svg?height=120&width=120"}
                      alt={bundle.name}
                      width={120}
                      height={120}
                      className="rounded-lg object-cover"
                    />
                  </div>

                  <h4 className="font-medium text-start text-sm mb-2 line-clamp-1">{bundle.name}</h4>

                  <div className="text-start">
                    {bundle.original_price > bundle.price && (
                      <p className="text-xs text-gray-500 line-through mb-1">{formatPrice(bundle.original_price)}</p>
                    )}
                    <p className="font-semibold text-gray-900">{formatPrice(bundle.price)}</p>
                  </div>
                </div>

                {index < bundles.length - 1 && (
                  <div className="flex items-center justify-center ml-5">
                    <Plus className="h-5 w-5 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:w-80 bg-gray-50 rounded-lg p-6">
          <div className="space-y-4">
            {/* Current Product */}
            {currentProduct && (
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={true}
                  disabled
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">This product:</span> {currentProduct.name}
                  </p>
                  <p className="text-sm text-gray-600">({formatPrice(currentProduct.price)})</p>
                </div>
              </div>
            )}

            {/* Bundle Products */}
            {bundles.map((bundle) => (
              <div key={bundle.id} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedBundles.includes(bundle.id)}
                  onChange={() => onBundleToggle(bundle.id)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium truncate">{bundle.name}</p>
                  <p className="text-sm text-gray-600">({formatPrice(bundle.price)})</p>
                </div>
              </div>
            ))}

            {/* Total */}
            <div className="border-t pt-4 mt-6">
              {totalSavings > 0 && <p className="text-xs text-green-600 mb-4 font-semibold text-end">You save {formatPrice(totalSavings)}</p>}
              <div className="flex justify-between items-center mb-4">
                
                <span className="font-semibold">Total:</span>
                <span className="text-xl font-bold text-blue-800">{formatPrice(totalPrice)}</span>
              </div>

              
              <button
                className="w-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white font-semibold py-2 text-sm rounded-full"
                disabled={selectedCount === 0}
              >
                Add selected to cart ({selectedCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
