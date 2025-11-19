"use client"

import { useState, useEffect } from "react"
import { X, Sparkles, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

interface WelcomePopupProps {
  isOpen: boolean
  onClose: () => void
}

export function WelcomePopup({ isOpen, onClose,popupBanner }: WelcomePopupProps) {
  const [isVisible, setIsVisible] = useState(false)
console.log(popupBanner);
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsVisible(true), 100)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [isOpen])

  const handleGetNow = () => {
    console.log("User clicked Get Now!")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[99999999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

    
      <div
        className={`relative w-full max-w-sm mx-auto transform transition-all duration-500 ${
          isVisible ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-4"
        }`}
      >
       
     <Link href={popupBanner[0]?.url || '/'}>
      <Image className="rounded-xl" alt="pop-up-banner" width={1000} height={1000} src={popupBanner[0].image}></Image>
     </Link>

      
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 z-[10000]">
          <button
            onClick={onClose}
            className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center transition cursor-pointer duration-300 hover:scale-110 shadow-md group "
          >
            <X className="w-4 h-4 text-gray-100 group-hover:rotate-90 transition duration-300" />
          </button>
        </div>

        {/* Floating Gift Icon */}
        <div className="absolute hidden md:flex -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-800 to-cyan-600 rounded-full  items-center justify-center shadow-lg animate-bounce">
          <Gift className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}
