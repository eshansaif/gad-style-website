"use client"

import { useState } from "react"
import { Tag, Copy, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const CouponCard = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("SUMMER25")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="flex justify-center items-center w-full">
      <div className="">
        {/* Main coupon card */}
        <div className="bg-white  h-[45vh] lg:h-[70vh]  overflow-hidden rounded-2xl border border-gray-100 transition-all duration-300 transform hover:-translate-y-1">
          {/* Header section with discount */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 px-4 xl:px-4 py-4 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full"></div>
            <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white/5 rounded-full"></div>

            {/* Content */}
            <div className="relative flex items-start gap-0 justify-center">
              <div className="text-center flex-1">
                <div className="text-2xl lg:text-3xl font-black mb-1 text-white drop-shadow-lg">
                  25% OFF
                </div>
                <div className="text-sm lg:text-base font-semibold text-blue-100 tracking-wide">
                  Summer Sale
                </div>
              </div>
              <div className="flex mt-1">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Content section */}
          <div className="p-3 sm:p-4 lg:p-5 space-y-4 sm:space-y-5">
            <div className="text-center">
              <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 leading-tight">
                Get 25% off your next purchase
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Valid on all items. Minimum purchase of $50 required.
              </p>
            </div>

            {/* Coupon code */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl lg:p-4 p-2 border-2 border-dashed border-gray-200 hover:border-blue-300 transition-colors duration-200">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                    Coupon Code
                  </div>
                  <div className="text-sm lg:text-lg font-mono font-black text-gray-800 tracking-wider">
                    SUMMER25
                  </div>
                </div>
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  size="sm"
                  className={`flex items-center gap-2 transition-all duration-200 px-3 py-2 sm:px-4 sm:py-2 ${
                    copied
                      ? "bg-green-50 border-green-300 text-green-700 shadow-md"
                      : "bg-white hover:bg-blue-50 border-gray-300 hover:border-blue-400 shadow-sm hover:shadow-md"
                  }`}
                >
                  <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm font-semibold">{copied ? "Copied!" : "Copy"}</span>
                </Button>
              </div>
            </div>

            {/* Expiry info */}
            <div className="flex items-center justify-center gap-2 text-sm sm:text-base text-gray-500 bg-gray-50 rounded-lg py-2 px-4">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              <span className="font-medium">Expires: July 31, 2024</span>
            </div>

            {/* CTA Button */}
            <button className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 hover:from-blue-500 hover:via-blue-600 hover:to-cyan-500 text-white font-semibold py-2 sm:py-2 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] text-sm sm:text-base lg:text-lg tracking-wide">
              <span className="flex items-center justify-center gap-2">
                Claim Offer
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CouponCard
