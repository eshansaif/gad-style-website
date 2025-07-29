



"use client"

import Image from "next/image"
import { Menu, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Categories() {
  const categories = [
    // {
    //   name: "Charger",
    //   image: "/charger_v2.png",
    //   alt: "Charger",
    // },
    {
      name: "Humidifier",
      image: "/1.png",
      alt: "Humidifier",
    },
    {
      name: "Eyewear",
      image: "/2.png",
      alt: "Eyewear",
    },
    {
      name: "Lighter",
      image: "/3.png",
      alt: "Lighter",
    },
    {
      name: "Flashlight",
      image: "/10.jpg",
      alt: "Flashlight",
    },
    {
      name: "Toys",
      image: "/4.png",
      alt: "Toys",
    },
    {
      name: "Card Holder",
      image: "/5.png",
      alt: "Card Holder",
    },
    {
      name: "Umbrella",
      image: "/6.png",
      alt: "Umbrella",
    },
    {
      name: "Office file",
      image: "/7.png",
      alt: "Office file",
    },
    {
      name: "Digital Clock",
      image: "/8.png",
      alt: "Digital Clock",
    },
  ]

  return (
    <div className="w-full hidden md:block bg-white py-2 lg:py-4">
      <div className="w-full max-w-11/12 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-2 lg:mb-4">
          <h2 className="text-lg  lg:text-xl font-bold text-gray-800 mb-1">Shop by Category</h2>
          <p className="text-gray-600 text-sm lg:text-base">Discover our wide range of products</p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid xl:grid-cols-10 lg:grid-cols-9 md:grid-cols-5 grid-cols-4 justify-center items-center gap-6 xl:gap-6 overflow-x-hidden pt-5">
          {categories.map((category, index) => (
            <Link
            href='/product-category'
              key={index}
              className="flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 hover:-translate-y-2"
            >
              <Link href='/product-category' className="w-20 h-20 xl:w-28 xl:h-28 rounded-full bg-gray-200 flex items-center justify-center mb-3 group-hover:shadow-sm group-hover:shadow-blue-100 transition-all duration-300 p-2">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.alt}
                  width={90}
                  height={90}
                  className="object-contain group-hover:scale-105 transition-transform rounded-full duration-300 border-2 border-white"
                />
              </Link>
              <span className="text-xs uppercase font-medium text-gray-700 text-center leading-tight group-hover:text-cyan-600 transition-colors duration-300">
                {category.name}
              </span>
            </Link>
          ))}

          {/* All Categories Button - Desktop */}
          <div className="flex flex-col items-center cursor-pointer group transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 xl:w-28 xl:h-28 rounded-full bg-gray-200 flex items-center justify-center mb-3 group-hover:shadow-sm group-hover:shadow-blue-100 transition-all duration-300 p-2">
              <Image className="border-2 border-white rounded-full" width={100} height={100} alt="logo" src='/9.png'></Image>
            </div>
            <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300">
              MORE CATEGORIES
            </span>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:grid lg:hidden grid-cols-6 gap-6 justify-items-center">
          {categories.slice(0, 10).map((category, index) => (
            <Link
            href='/product-category'
              key={index}
              className="flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-18 h-18 rounded-full border-2 border-gray-200 flex items-center justify-center mb-3 group-hover:border-blue-300 group-hover:shadow-lg group-hover:shadow-blue-100 transition-all duration-300 bg-white p-4 group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-cyan-50">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.alt}
                  width={32}
                  height={32}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300 max-w-16">
                {category.name}
              </span>
            </Link>
          ))}

          {/* Show More Button - Tablet */}
          <div className="flex flex-col items-center cursor-pointer group transition-all duration-300 hover:-translate-y-2">
            <div className="w-18 h-18 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex justify-center items-center hover:from-blue-500 hover:to-cyan-500 mb-3 shadow-lg hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 group-hover:scale-105">
              <ArrowRight size={20} className="text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300">
              MORE
            </span>
          </div>
        </div>

        {/* Mobile Layout - Horizontal Scroll */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 px-2 scrollbar-hide">
            {categories.map((category, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 flex-shrink-0"
              >
                <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center mb-2 group-hover:border-blue-300 group-hover:shadow-lg group-hover:shadow-blue-100 transition-all duration-300 bg-white p-3 group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-cyan-50 active:scale-95">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.alt}
                    width={28}
                    height={28}
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300 max-w-14">
                  {category.name}
                </span>
              </div>
            ))}

            {/* All Categories Button - Mobile */}
            <div className="flex flex-col items-center cursor-pointer group transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 xl:w-28 xl:h-28 rounded-full bg-gray-200 flex items-center justify-center mb-3 group-hover:shadow-sm group-hover:shadow-blue-100 transition-all duration-300 p-2">
              <Image className="border-2 border-white rounded-full" width={100} height={100} alt="logo" src='/9.png'></Image>
            </div>
            <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300">
              MORE CATEGORIES
            </span>
          </div>
          </div>

          {/* Mobile scroll indicator */}
          <div className="flex justify-center mt-2">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span>Swipe to see more</span>
              <ArrowRight size={12} />
            </div>
          </div>
        </div>

        {/* View All Categories Button - Desktop & Tablet */}
        {/* <div className="hidden md:flex justify-center mt-8 lg:mt-12">
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2">
            View All Categories
            <ArrowRight size={18} />
          </Button>
        </div> */}
      </div>

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}
