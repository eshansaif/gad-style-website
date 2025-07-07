// import Image from "next/image"
// import { Menu } from "lucide-react"
// import { Button } from "@/components/ui/button"

// export default function Categories() {
//   const categories = [
//     {
//       name: "Charger",
//       image: "/adapter (1).png",
//       alt: "Charger",
//     },
//     {
//       name: "Security Camara",
//       image: "/cctv.png",
//       alt: "Camara",
//     },
//     {
//       name: "Eearbuds",
//       image: "/earphone.png",
//       alt: "Eearbuds",
//     },
//     {
//       name: "Fan",
//       image: "/fan.png",
//       alt: "Fan",
//     },
//     {
//       name: "gift",
//       image: "/gift.png",
//       alt: "gift",
//     },
//     {
//       name: "Gadgets",
//       image: "/gadgets.png",
//       alt: "Gadgets",
//     },
//     {
//       name: "Power bank",
//       image: "/power-bank.png",
//       alt: "Power bank",
//     },
//     {
//       name: "KIDS",
//       image: "/donate.png",
//       alt: "Kids",
//     },
//     {
//       name: "Phone Cover",
//       image: "/tempered-glass.png",
//       alt: "Kids",
//     },
    
//     {
//       name: "Watch",
//       image: "/wrist-watch.png",
//       alt: "Watch",
//     },
//   ]

//   return (
//     <div className="w-11/12 mx-auto mt-6 pb-4 py-6">
//       <div className="flex justify-center items-center gap-7 overflow-hidden">
//         {categories.map((category, index) => (
//           <div key={index} className="flex flex-col items-center justify-center cursor-pointer group">
//             <div className="w-24 h-24 rounded-full border shadow-sm border-gray-300 flex items-center justify-center mb-2 group-hover:bg-gray-100 transition-colors p-7">
//               <Image
//                 src={category.image || "/placeholder.svg"}
//                 alt={category.alt}
//                 width={50}
//                 height={50}
//                 className="object-contain"
//               />
//             </div>
//             <span className="text-xs font-medium text-gray-700 text-center uppercase leading-tight">{category.name}</span>
//           </div>
//         ))}

//         {/* Categories Menu Button */}
//         <div className="flex flex-col items-center cursor-pointer group">
//           <div size="icon" className="w-24 h-24 rounded-full bg-[#8B4B6B] flex justify-center items-center hover:bg-[#7A4159] mb-2">
//             <Menu size={30} className=" text-white text-6xl" />
//           </div>
//           <span className="text-xs font-medium text-gray-700 text-center leading-tight">CATEGORIES</span>
//         </div>
//       </div>
//     </div>
//   )
// }




"use client"

import Image from "next/image"
import { Menu, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Categories() {
  const categories = [
    {
      name: "Charger",
      image: "/charger_v2.png",
      alt: "Charger",
    },
    {
      name: "Security Camera",
      image: "/cctv.png",
      alt: "Camera",
    },
    {
      name: "Earbuds",
      image: "/earphone.png",
      alt: "Earbuds",
    },
    {
      name: "Fan",
      image: "/fan.png",
      alt: "Fan",
    },
    {
      name: "Gift",
      image: "/gift.png",
      alt: "Gift",
    },
    {
      name: "Gadgets",
      image: "/gadgets_v1.png",
      alt: "Gadgets",
    },
    {
      name: "Power Bank",
      image: "/power-bank.png",
      alt: "Power Bank",
    },
    {
      name: "Kids",
      image: "/kids_v2.png",
      alt: "Kids",
    },
    {
      name: "Phone Cover",
      image: "/phone_cover_v1.png",
      alt: "Phone Cover",
    },
    {
      name: "Watch",
      image: "/smart_watch_v1.png",
      alt: "Watch",
    },
  ]

  return (
    <div className="w-full bg-white py-8 lg:py-12">
      <div className="w-full max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">Shop by Category</h2>
          <p className="text-gray-600 text-sm lg:text-base">Discover our wide range of products</p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex justify-center items-center gap-6 xl:gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full border-2 border-gray-200 flex items-center justify-center mb-3 group-hover:border-blue-300 group-hover:shadow-lg group-hover:shadow-blue-100 transition-all duration-300 bg-white p-4 xl:p-5 group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-cyan-50">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.alt}
                  width={50}
                  height={50}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-xs xl:text-sm font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300 max-w-16 xl:max-w-20">
                {category.name}
              </span>
            </div>
          ))}

          {/* All Categories Button - Desktop */}
          <div className="flex flex-col items-center cursor-pointer group transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex justify-center items-center hover:from-blue-500 hover:to-cyan-500 mb-3 shadow-lg hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 group-hover:scale-105">
              <Menu size={28} className="text-white" />
            </div>
            <span className="text-xs xl:text-sm font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300">
              ALL CATEGORIES
            </span>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:grid lg:hidden grid-cols-6 gap-6 justify-items-center">
          {categories.slice(0, 10).map((category, index) => (
            <div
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
            </div>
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
            <div className="flex flex-col items-center cursor-pointer group transition-all duration-300 flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex justify-center items-center hover:from-blue-500 hover:to-cyan-500 mb-2 shadow-lg hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 active:scale-95">
                <Menu size={20} className="text-white" />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-blue-600 transition-colors duration-300 max-w-14">
                ALL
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
        <div className="hidden md:flex justify-center mt-8 lg:mt-12">
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2">
            View All Categories
            <ArrowRight size={18} />
          </Button>
        </div>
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
