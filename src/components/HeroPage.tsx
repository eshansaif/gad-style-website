"use client"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { Autoplay, Pagination } from "swiper/modules"
import { useRef, useState } from "react"
import CouponCard from "./CouponCard"
import { Button } from "@/components/ui/button"
import { ArrowBigRight } from "lucide-react"
import { IoIosArrowForward } from "react-icons/io"

// Interfaces from your code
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
  products: any // adjust this type to match your actual products data
}

// Fallback slider data
const fallbackSlider = [
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
]

const HeroPage = ({ slider, products }: HeroPageProps) => {
  const swiperRef = useRef(null)
  const searchInputRef = useRef(null)
  const searchResultsRef = useRef(null)
  const [focused, setfocused] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [keyword, setKeyword] = useState("")

  // Extract slider images or fallback
  const sliderData =
    slider[0]?.image_path?.length > 0
      ? slider[0].image_path
      : fallbackSlider

  return (
    <div className="w-full bg-white py-2 sm:py-4 lg:py-4">
      <div className="w-11/12 mx-auto">
        {/* Main grid: 1 col mobile → 4 cols desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 xl:gap-6 md:auto-rows-fr">
          {/* Slider + Promo (span 3 cols on desktop) */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Slider (2 columns on desktop) */}
            <div className="h-[35vh] sm:h-[45vh] lg:h-full lg:col-span-2 relative overflow-hidden rounded-xl sm:rounded-2xl">
              <Swiper
                autoplay={{ delay: 3000, disableOnInteraction: false }}
  loop
  speed={700}
  pagination={{ dynamicBullets: true, clickable: true }}
  modules={[Autoplay, Pagination]}
  className="w-full h-full custom-swiper"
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

            {/* New User Promo (1 column on desktop) */}
            <div className="bg-white border relative rounded-lg shadow-md flex flex-col h-full w-full">
              {/* Header strip */}
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-sm sm:text-base md:text-lg px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-3 rounded-t-lg text-center">

                New User, UP TO 90% Off

                <div className="bg-gray-200 p-1 rounded-full hover:bg-gray-100 cursor-pointer text-blue-600">
                <IoIosArrowForward size={15}></IoIosArrowForward>
                </div>
              </div>

              {/* Product grid */}
              <div
                className="grid gap-2 sm:gap-3 md:gap-4 p-3 sm:p-3 md:p-3 flex-grow
                           grid-cols-3 justify-center items-center justify-items-center  rounded-xl md:grid-cols-2 xl:grid-cols-2  overflow-y-auto md:absolute bottom-1 bg-white"
              >
                {products?.data?.data
                  ?.slice(0, 4)
                  ?.map((item: any) => (
                    <div className="shadow-sm p-2 rounded-lg border border-gray-200" key={item.id}>
                      <div>
                        <Image
                          src={item.image_path || "/placeholder.svg"}
                          alt="product"
                          width={500} 
                          height={500}
                          loading="lazy"
                          className="object-cover w-32 h-32 xl:w-48 xl:h-36 rounded"
                        />
                      </div>
                      <div>
                        <span
                          className="text-blue-600 font-semibold
                      text-xs sm:text-sm md:text-sm
                      mt-auto mb-1"
                        >
                          ৳{item.retails_price}
                        </span>
                        <span
                          className="line-through text-[10px] sm:text-[11px] md:text-xs
                           text-gray-400 ml-1"
                        >
                          ৳{item.retails_price - 100}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Coupon Card (1 column on desktop) */}
          <div className="col-span-1 md:flex justify-center items-start md:h-full h-fit">
            <CouponCard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroPage

