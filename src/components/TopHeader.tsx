"use client"

import { useState } from "react"
import Marquee from "react-fast-marquee"
import { X } from "lucide-react"

const promoMessages = [
  "LIMITED TIME OFFER: FASHION SALE YOU CAN'T RESIST",
  "FREE SHIPPING AND RETURNS!!",
  "NEW SEASON, NEW STYLES: FASHION SALE YOU CAN'T MISS",
]

const TopHeader = () => {
  const [showPromoBanner, setShowPromoBanner] = useState(true)

  return (
    <>
      {showPromoBanner && (
        <div className="relative w-full bg-slate-900 text-white z-[9999999] hidden md:block mozilla">
          {/* Marquee text */}
          <Marquee
            gradient={false}
            speed={50}
            pauseOnHover
            className="text-xs font-medium tracking-wide py-1.5 pt-1.5 flex items-center"
          >
            {promoMessages.map((msg, index) => (
              <span key={index} className="flex items-center mx-5 whitespace-nowrap">
                <span>{msg}</span>
                {/* Add dash separator except for last item */}
                {index !== promoMessages.length - 1 && (
                  <span className="mx-5 text-white select-none">—</span>
                )}
              </span>
            ))}
          </Marquee>

          {/* Close button */}
          <button
            onClick={() => setShowPromoBanner(false)}
            className="absolute top-1 right-3 text-white bg-black/60 hover:bg-black/70 p-1 rounded-full transition-all duration-300 cursor-pointer z-50"
          >
            <X size={12} />
          </button>
        </div>
      )}
    </>
  )
}

export default TopHeader
