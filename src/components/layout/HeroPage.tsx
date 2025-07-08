"use client"

import type React from "react"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { Autoplay, Pagination } from "swiper/modules"
import { useCallback, useRef, useState } from "react"
import CouponCard from "./CouponCard"
import { useGetNewArrivalsQuery } from "@/src/store/services/productsApi"

// TypeScript interfaces
interface SliderData {
  status: number
  data: Array<{
    image_path: string[]
  }>
}

interface Product {
  id: number
  image: string
  price: string
  original: string
}

interface HeroPageProps {
  slider: SliderData
}

// Static products data - replace with your actual data
const products: Product[] = [
  { id: 1, image: "/placeholder.svg?height=160&width=160", price: "$4.90", original: "$31.09" },
  { id: 2, image: "/placeholder.svg?height=160&width=160", price: "$9.90", original: "$24.91" },
  { id: 3, image: "/placeholder.svg?height=160&width=160", price: "$9.90", original: "$46.32" },
  { id: 4, image: "/placeholder.svg?height=160&width=160", price: "$22.90", original: "$83.46" },
]

const HeroPage = ({ slider, products }: HeroPageProps) => {

  // const {data: products} = useGetNewArrivalsQuery(); 

  // console.log(products)

  const swiperRef = useRef(null)
  const searchInputRef = useRef(null)
  const searchResultsRef = useRef(null)
  const [focused, setfocused] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [keyword, setKeyword] = useState("")

  // const handleClose = useCallback(
  //   (e: MouseEvent) => {
  //     if (
  //       searchInputRef.current &&
  //       searchResultsRef.current &&
  //       (searchInputRef.current.contains(e.target as Node) || searchResultsRef.current.contains(e.target as Node))
  //     ) {
  //       return
  //     }
  //     setShowBar(false)
  //   },
  //   [searchInputRef, searchResultsRef],
  // )

  // const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = e.target.value
  //   setKeyword(value)
  //   if (value.trim() === "") {
  //     setShowBar(false)
  //     return
  //   }
  //   setShowBar(true)
  // }

  // Fallback slider data if API fails
  const fallbackSlider = {
    status: 200,
    data: [
      {
        image_path: [
          "/placeholder.svg?height=400&width=800",
          "/placeholder.svg?height=400&width=800",
          "/placeholder.svg?height=400&width=800",
        ],
      },
    ],
  }

  const sliderData =  slider[0]?.image_path?.length > 0 ? slider[0]?.image_path : fallbackSlider

  return (
     <div className="w-full bg-white py-4">
      <div className="w-11/12 h-[45vh] lg:h-[70vh] relative overflow-hidden mx-auto grid gap-4 md:grid-cols-4">


        {/* Slider + New User Promo Section (2 Columns) */}
        <div className="col-span-full md:col-span-3 grid gap-4 md:grid-cols-3">
          {/* Slider (Takes 2 columns in inner grid) */}
          <div className="md:col-span-2 h-[45vh] lg:h-[70vh] relative overflow-hidden rounded-2xl">
            <Swiper
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop
              speed={700}
              pagination={{ dynamicBullets: true, clickable: true }}
              modules={[Autoplay, Pagination]}
              className="w-full h-full"
            >
              {sliderData.map((img, idx) => (
                <SwiperSlide key={idx} className="relative w-full h-full">
                  <Image
                    src={img || "/placeholder.svg?height=400&width=800"}
                    alt={`slide ${idx + 1}`}
                    fill
                    className="object-cover"
                    priority={idx === 0}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* New User Promo */}
          <div className="md:col-span-1 h-full bg-white rounded-lg shadow-sm flex flex-col">
  {/* Header */}
  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-base lg:text-lg px-4 py-3 rounded-t-lg text-center">
    New User, UP TO 90% Off
  </div>

  {/* Product Grid */}
  <div className="grid grid-cols-2 gap-3 p-3 lg:p-4 flex-grow">
    {products?.data?.data?.slice(0, 4)?.map((item) => (
      <div key={item.id} className="text-start border px-1 rounded-sm flex flex-col">
        <Image
          src={item.image_path || "/placeholder.svg"}
          alt="product"
          width={120}
          height={120}
          className="rounded w-full h-24 md:h-28 lg:h-32 object-cover"
        />
        <p className="text-blue-600 text-xs lg:text-sm font-semibold mt-auto mb-2 px-2">
          ৳{item.retails_price}
          <span className="line-through text-[10px] text-gray-400 ml-1 mt-auto">
            ৳{item.retails_price}
          </span>
        </p>
      </div>
    ))}
  </div>
</div>

        </div>

       
        <div className="col-span-full md:col-span-1 flex justify-center md:items-start">
          <CouponCard />
        </div>
      </div>
    </div>
  )
}

export default HeroPage
