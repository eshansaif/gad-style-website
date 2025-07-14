"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowRight, Camera, GlassesIcon as Sunglasses, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"

export default function EventSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 5, minutes: 25, seconds: 43 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 }
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const products = [
    {
      id: 1,
      title: "Hot Savings",
      subtitle: "Summer Dresses",
      image: "/p-5.jpg",
      originalPrice: "$89.99",
      salePrice: "$26.99",
      discount: "70% OFF",
    },
    {
      id: 2,
      title: "Tech Deals",
      subtitle: "Photography Gear",
      image: "/p-6.jpg",
      originalPrice: "$299.99",
      salePrice: "$149.99",
      discount: "50% OFF",
    },
    {
      id: 3,
      title: "Art Collection",
      subtitle: "Wall Prints",
      image: "/p-7.jpg",
      originalPrice: "$49.99",
      salePrice: "$19.99",
      discount: "60% OFF",
    },
    {
      id: 4,
      title: "Bestsellers",
      subtitle: "Summer Essentials",
      image: "/p-8.jpg",
      originalPrice: "$79.99",
      salePrice: "$39.99",
      discount: "50% OFF",
    },
    {
      id: 5,
      title: "Trendy Watches",
      subtitle: "Timepieces",
      image: "/p-9 .jpg",
      originalPrice: "$199.99",
      salePrice: "$89.99",
      discount: "55% OFF",
    },
    {
      id: 6,
      title: "Casual Wear",
      subtitle: "Men’s Collection",
      image: "/p-10.jpg",
      originalPrice: "$59.99",
      salePrice: "$29.99",
      discount: "50% OFF",
    },
    {
      id: 7,
      title: "Decor Delights",
      subtitle: "Boho Lamps",
      image: "/p-12.jpg",
      originalPrice: "$89.99",
      salePrice: "$45.99",
      discount: "48% OFF",
    },
    {
      id: 8,
      title: "Tech Bundles",
      subtitle: "Gadget Kits",
      image: "/p-11.jpg",
      originalPrice: "$499.99",
      salePrice: "$349.99",
      discount: "30% OFF",
    },
  ]

  return (
    <section className="relative group w-full lg:w-11/12 mx-auto min-h-[60vh] overflow-hidden mt-6 lg:mt-10 lg:rounded-t-[100px]">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/summerSale.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      ></div>

      {/* Floating Elements (same as before, omitted here for brevity) */}

      {/* Header */}
      <div className="relative z-10 mx-auto px-4 py-8 text-center">
        <h1 className="text-5xl font-black">
          <span className="bg-gradient-to-r from-blue-700 via-red-400 to-yellow-400 bg-clip-text text-transparent" style={{ fontFamily: '"Pacifico", cursive' }}>
            Summer
          </span>{" "}
          <span className="bg-gradient-to-r from-yellow-400 via-red-400 to-blue-800 bg-clip-text text-transparent" style={{ fontFamily: '"Pacifico", cursive' }}>
            Sale
          </span>
        </h1>

        {/* Countdown */}
        <div className="flex justify-center gap-4 my-6">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="bg-white/20 backdrop-blur-sm px-3 py-2 rounded-md">
              <div className="text-xl font-bold">{value.toString().padStart(2, "0")}</div>
              <div className="text-xs uppercase">{unit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Swiper Product Slider */}
      <div className="relative xl:w-6xl mx-auto w-11/12 py-6 z-10">
        {/* Navigation Buttons */}
        <div className="absolute cursor-pointer top-1/2 -translate-y-1/2 left-2 lg:-left-16 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="swiper-button-prev-custom p-2 rounded-full bg-white shadow-md hover:scale-110 transition">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </div>
        </div>
        <div className="absolute cursor-pointer top-1/2 -translate-y-1/2 right-2 lg:-right-16 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="swiper-button-next-custom p-2 rounded-full bg-white shadow-md hover:scale-110 transition">
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={25}
          slidesPerView={4}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden transition-all duration-300 h-80">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    fill
                    src={product.image}
                    alt={product.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">{product.title}</h3>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl font-bold text-gray-900">{product.salePrice}</span>
                    <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                  </div>
                  <div className="text-xs text-pink-600 font-bold">{product.discount}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CTA Button */}
      <div className="text-center z-10 relative mt-4 mb-10 flex flex-col justify-center items-center ">
        <button className="flex justify-center items-center bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-400 hover:to-blue-500 text-white text-lg px-16 py-3 rounded-full shadow-xl hover:tracking-wider transition-all duration-700">
          UP TO 70% OFF <ArrowRight className="w-5 h-5 ml-2 text-cyan-200" />
        </button>
      </div>
    </section>
  )
}
