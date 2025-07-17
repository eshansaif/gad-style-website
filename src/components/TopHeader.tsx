"use client"

import { X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import topHeader from "../../public/top-bar.png"

const TopHeader = () => {
  const [showPromoBanner, setShowPromoBanner] = useState(true)

  return (
    <>
      {showPromoBanner && (
        <div className="relative hidden md:block w-full z-[9999999]">
          {/* Full-width image */}
          <Image
            src={topHeader}
            alt="Top Header"
            className="w-full object-cover"
            priority
          />

          {/* Close button (X icon) */}
          <button
            onClick={() => setShowPromoBanner(false)}
            className="absolute top-0.5 right-2 text-white bg-black/50 hover:bg-black/70 p-0.5 rounded-full transition-all duration-300 z-[9999999] cursor-pointer"
          >
            <X size={12} />
          </button>
        </div>
      )}
    </>
  )
}

export default TopHeader
