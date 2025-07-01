// import { Tag, Clock, Copy } from "lucide-react"
// import { Button } from "@/components/ui/button"

// export default function Component() {
//   return (
//     <div className="flex items-center">
//       <div className="relative max-w-md w-full">
//         {/* Main coupon card */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-dashed border-gray-200">
//           {/* Header section with discount */}
//           <div className="bg-gradient-to-r from-gray-900 to-blue-600 px-6 py-8 text-white relative">
//             <div className="absolute top-4 right-4">
//               <Tag className="w-6 h-6 text-purple-200" />
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold mb-2">25% OFF</div>
//               <div className="text-lg font-medium text-purple-100">Summer Sale</div>
//             </div>

//             {/* Decorative circles for coupon effect */}
//             <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full"></div>
//             <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full"></div>
//           </div>

//           {/* Content section */}
//           <div className="p-6 space-y-4">
//             <div className="text-center">
//               <h3 className="text-xl font-semibold text-gray-800 mb-2">Get 25% off your next purchase</h3>
//               <p className="text-gray-600 text-sm">Valid on all items. Minimum purchase of $50 required.</p>
//             </div>

//             {/* Coupon code */}
//             <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Coupon Code</div>
//                   <div className="text-lg font-mono font-bold text-gray-800">SUMMER25</div>
//                 </div>
//                 <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
//                   <Copy className="w-4 h-4" />
//                   Copy
//                 </Button>
//               </div>
//             </div>

//             {/* Expiry info */}
//             <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
//               <Clock className="w-4 h-4" />
//               <span>Expires: July 31, 2024</span>
//             </div>

//             {/* CTA Button */}
//             <Button className="w-full bg-gradient-to-r from-gray-800 to-blue-600 hover:from-gray-900 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl transform hover:-translate-y-0.5">
//               Claim Offer
//             </Button>
//           </div>
//         </div>

//         {/* Decorative elements */}
//         <div className="absolute -top-2 -left-2 w-4 h-4 bg-blue-200 rounded-full opacity-60"></div>
//         <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-200 rounded-full opacity-60"></div>
//         <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-200 rounded-full opacity-60"></div>
//         <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-200 rounded-full opacity-60"></div>
//       </div>
//     </div>
//   )
// }



"use client"

import { Tag, Clock, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function CouponCard() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText("SUMMER25")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center">
      <div className="relative max-w-md w-full">
        {/* Main coupon card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-dashed border-gray-200">
          {/* Header section with discount */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 sm:px-6 py-6 sm:py-8 text-white relative">
            <div className="absolute top-4 right-4">
              <Tag className="w-5 h-5 sm:w-6 sm:h-6 text-purple-200" />
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">25% OFF</div>
              <div className="text-base sm:text-lg font-medium text-purple-100">Summer Sale</div>
            </div>
            {/* Decorative circles for coupon effect */}
            <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full"></div>
            <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full"></div>
          </div>

          {/* Content section */}
          <div className="p-4 sm:p-6 space-y-4">
            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Get 25% off your next purchase</h3>
              <p className="text-gray-600 text-sm">Valid on all items. Minimum purchase of $50 required.</p>
            </div>

            {/* Coupon code */}
            <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Coupon Code</div>
                  <div className="text-base sm:text-lg font-mono font-bold text-gray-800">SUMMER25</div>
                </div>
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  size="sm"
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    copied ? "bg-green-50 border-green-200 text-green-700" : "bg-transparent hover:bg-gray-50"
                  }`}
                >
                  <Copy className="w-4 h-4" />
                  <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                </Button>
              </div>
            </div>

            {/* Expiry info */}
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>Expires: July 31, 2024</span>
            </div>

            {/* CTA Button */}
            <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl transform hover:-translate-y-0.5">
              Claim Offer
            </Button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-200 rounded-full opacity-60"></div>
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-200 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-cyan-200 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-cyan-200 rounded-full opacity-60"></div>
      </div>
    </div>
  )
}
