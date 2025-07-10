"use client"

import { useState, useEffect } from "react"
import { X, Sparkles, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomePopupProps {
  isOpen: boolean
  onClose: () => void
}

export function WelcomePopup({ isOpen, onClose }: WelcomePopupProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Small delay for smooth animation
      const timer = setTimeout(() => setIsVisible(true), 100)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [isOpen])

  const handleGetNow = () => {
    // You can add logic here to redirect to offers page or apply coupon
    console.log("User clicked Get Now!")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed  z-[9999] flex items-center justify-center p-4 inset-0">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Popup Container */}
      <div
        className={`relative w-full max-w-sm mx-auto transform transition-all duration-500 ${
          isVisible ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-4"
        }`}
      >
        {/* Main Popup */}
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
          {/* Header Section with Dark Background */}
          <div className="relative bg-gradient-to-r from-gray-800 via-gray-900 to-black px-8 py-8 text-center overflow-hidden">
            {/* Sparkle Effects */}
            <div className="absolute top-4 left-6">
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
            </div>
            <div className="absolute top-6 right-8">
              <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse delay-300" />
            </div>
            <div className="absolute bottom-4 left-8">
              <Sparkles className="w-3 h-3 text-blue-600 animate-pulse delay-700" />
            </div>
            <div className="absolute bottom-6 right-6">
              <Sparkles className="w-4 h-4 text-cyan-600 animate-pulse delay-500" />
            </div>
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
              <Sparkles className="w-2 h-2 text-blue-600 animate-pulse delay-1000" />
            </div>

            {/* Additional scattered sparkles */}
            <div className="absolute top-12 right-12">
              <div className="w-1 h-1 bg-blue-600 rounded-full animate-pulse delay-200"></div>
            </div>
            <div className="absolute bottom-8 left-12">
              <div className="w-1 h-1 bg-blue-600  rounded-full animate-pulse delay-600"></div>
            </div>
            <div className="absolute top-10 left-10">
              <div className="w-1.5 h-1.5 bg-cyan-400  rounded-full animate-pulse delay-800"></div>
            </div>

            {/* Header Text */}
            <div className="relative z-10">
              <h2 className="text-white text-2xl font-bold leading-tight">Exclusive Coupon Pack</h2>
              <p className="text-white text-xl font-bold mt-1">For You</p>
            </div>
          </div>

          {/* Orange Congratulations Section */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-400 px-8 py-8 text-center text-white relative overflow-hidden">
            {/* Decorative curves on sides */}
            <div className="absolute -left-4 top-0 bottom-0 w-8">
              <div className="w-full h-full bg-white rounded-r-full opacity-20"></div>
            </div>
            <div className="absolute -right-4 top-0 bottom-0 w-8">
              <div className="w-full h-full bg-white rounded-l-full opacity-20"></div>
            </div>

            <div className="relative z-10">
              <p className="text-lg font-semibold mb-2">Congratulations You Win</p>
              <div className="text-5xl font-black">$15</div>
            </div>
          </div>

          {/* Bottom Section with Button */}
          <div className="bg-white px-8 py-8">
            <Button
              onClick={handleGetNow}
              className="w-full h-14 bg-black hover:bg-gray-800 text-white text-lg font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Now
            </Button>
          </div>

          {/* Close Button */}
          <div className="flex relative inset-1 z-[9999] -bottom-1 justify-center items-center justify-items-center">
            <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
          </div>
        </div>

        {/* Floating Gift Icon */}
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
          <Gift className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}
