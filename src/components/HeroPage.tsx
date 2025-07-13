// "use client"
// import Image from "next/image"
// import { Swiper, SwiperSlide } from "swiper/react"
// import "swiper/css"
// import "swiper/css/pagination"
// import { Autoplay, Pagination } from "swiper/modules"
// import { useRef, useState } from "react"
// import CouponCard from "./CouponCard"
// import { Button } from "@/components/ui/button"

// // TypeScript interfaces
// interface SliderData {
//   status: number
//   data: Array<{
//     image_path: string[]
//   }>
// }

// interface Product {
//   id: number
//   image: string
//   price: string
//   original: string
// }

// interface HeroPageProps {
//   slider: SliderData
// }

// // Static products data - replace with your actual data
// const products: Product[] = [
//   { id: 1, image: "/placeholder.svg?height=160&width=160", price: "$4.90", original: "$31.09" },
//   { id: 2, image: "/placeholder.svg?height=160&width=160", price: "$9.90", original: "$24.91" },
//   { id: 3, image: "/placeholder.svg?height=160&width=160", price: "$9.90", original: "$46.32" },
//   { id: 4, image: "/placeholder.svg?height=160&width=160", price: "$22.90", original: "$83.46" },
// ]

// const HeroPage = ({ slider, products }: HeroPageProps) => {
//   // const {data: products} = useGetNewArrivalsQuery();
//   // console.log(products)
//   const swiperRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const searchResultsRef = useRef(null)
//   const [focused, setfocused] = useState(false)
//   const [showBar, setShowBar] = useState(false)
//   const [keyword, setKeyword] = useState("")

//   // const handleClose = useCallback(
//   //   (e: MouseEvent) => {
//   //     if (
//   //       searchInputRef.current &&
//   //       searchResultsRef.current &&
//   //       (searchInputRef.current.contains(e.target as Node) || searchResultsRef.current.contains(e.target as Node))
//   //     ) {
//   //       return
//   //     }
//   //     setShowBar(false)
//   //   },
//   //   [searchInputRef, searchResultsRef],
//   // )

//   // const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   //   const value = e.target.value
//   //   setKeyword(value)
//   //   if (value.trim() === "") {
//   //     setShowBar(false)
//   //     return
//   //   }
//   //   setShowBar(true)
//   // }

//   // Fallback slider data if API fails
//   const fallbackSlider = {
//     status: 200,
//     data: [
//       {
//         image_path: [
//           "/placeholder.svg?height=400&width=800",
//           "/placeholder.svg?height=400&width=800",
//           "/placeholder.svg?height=400&width=800",
//         ],
//       },
//     ],
//   }

//   const sliderData = slider[0]?.image_path?.length > 0 ? slider[0]?.image_path : fallbackSlider

//   return (
//     <div className="w-full bg-white py-2 sm:py-4 lg:py-6">
//       <div className="w-11/12 mx-auto">
//         {/* Mobile Layout */}
//         <div className="block lg:hidden space-y-3 sm:space-y-4">
//           {/* Slider - Full width on mobile */}
//           <div className="h-[35vh] sm:h-[40vh] relative overflow-hidden rounded-xl sm:rounded-2xl">
//             <Swiper
//               autoplay={{ delay: 3000, disableOnInteraction: false }}
//               loop
//               speed={700}
//               pagination={{ dynamicBullets: true, clickable: true }}
//               modules={[Autoplay, Pagination]}
//               className="w-full h-full"
//             >
//               {sliderData.map((img, idx) => (
//                 <SwiperSlide key={idx} className="relative w-full h-full">
//                   <Image
//                     src={img || "/placeholder.svg?height=400&width=800"}
//                     alt={`slide ${idx + 1}`}
//                     fill
//                     className="object-cover"
//                     priority={idx === 0}
//                   />
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>

//           {/* Mobile Grid - New User Promo and Coupon */}
//           <div className="grid xl:grid-cols-2 grid-cols-1 gap-3 sm:gap-4">
//             {/* New User Promo */}
//             {/* ▸ New‑user promo card  */}
// <div className="bg-white relative rounded-lg shadow-sm flex flex-col h-full w-full
//                    ">

//   {/* ▸ Header strip */}
//   <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold
//                   text-sm sm:text-base md:text-lg px-3 sm:px-4 md:px-6
//                   py-2 sm:py-3 md:py-4 rounded-t-lg text-center">
//     New User, UP TO 90% Off
//   </div>

//   {/* ▸ Product grid */}
//   <div className="grid gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 md:p-5 flex-grow
//                   grid-cols-2     
//                   sm:grid-cols-3 
//                   md:grid-cols-4   
//                   xl:grid-cols-5"> 
//     {products?.data?.data?.slice(0, 10)?.map(item => (     /*  show up to 10 – change as needed */
//       <div key={item.id}
//           >
//         <div >
//           <Image
//           src={item.image_path || '/placeholder.svg'}
//           alt="product"
//           width={500}
//           height={500}             /* keeps next‑image happy */
//           loading="lazy"
          
//         />
//         </div>

//         <div>
//           <span className="text-blue-600 font-semibold
//                       text-xs sm:text-sm md:text-base
//                       mt-auto mb-1">৳{item.retails_price}</span>
//           <span className="line-through text-[10px] sm:text-[11px] md:text-xs
//                            text-gray-400 ml-1">
//             ৳{item.retails_price-100}
//           </span>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>


//             {/* Coupon Card */}
//             <div className="flex justify-center items-start">
//               <CouponCard />
//             </div>
//           </div>
//         </div>

//         {/* Desktop Layout */}
//         <div className="hidden lg:block">
//           <div className="h-[60vh] xl:h-[70vh] relative overflow-hidden grid gap-4 xl:gap-6 grid-cols-4">
//             {/* Slider + New User Promo Section (3 Columns) */}
//             <div className="col-span-3 grid gap-4 xl:gap-6 grid-cols-3">
//               {/* Slider (2 columns) */}
//               <div className="col-span-2 h-full relative overflow-hidden rounded-2xl">
//                 <Swiper
//                   autoplay={{ delay: 3000, disableOnInteraction: false }}
//                   loop
//                   speed={700}
//                   pagination={{ dynamicBullets: true, clickable: true }}
//                   modules={[Autoplay, Pagination]}
//                   className="w-full h-full"
//                 >
//                   {sliderData.map((img, idx) => (
//                     <SwiperSlide key={idx} className="relative w-full h-full">
//                       <Image
//                         src={img || "/placeholder.svg?height=400&width=800"}
//                         alt={`slide ${idx + 1}`}
//                         fill
//                         className="object-cover"
//                         priority={idx === 0}
//                       />
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>
//               </div>

//               {/* New User Promo (1 column) */}
//               <div className="col-span-1 h-full bg-white rounded-lg shadow-sm flex flex-col">
//                 <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-base xl:text-lg px-4 py-3 rounded-t-lg text-center">
//                   New User, UP TO 90% Off
//                 </div>
//                 <div className="grid grid-cols-2 gap-3 xl:gap-4 p-3 xl:p-4 flex-grow">
//                   {products?.data?.data?.slice(0, 4)?.map((item) => (
//                     <div key={item.id} className="text-start border px-1 xl:px-2 py-1 xl:py-2 rounded-sm flex flex-col">
//                       <Image
//                         src={item.image_path || "/placeholder.svg"}
//                         alt="product"
//                         width={120}
//                         height={120}
//                         className="rounded w-full h-24 xl:h-28 2xl:h-32 object-cover"
//                       />
//                       <p className="text-blue-600 text-xs xl:text-sm font-semibold mt-auto mb-2 px-1 xl:px-2">
//                         ৳{item.retails_price}
//                         <span className="line-through text-[10px] xl:text-xs text-gray-400 ml-1">
//                           ৳{item.retails_price}
//                         </span>
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Coupon Card (1 column) */}
//             <div className="col-span-1 flex justify-center items-start">
//                <div className="bg-gradient-to-b from-cyan-500/20 to-blue-700/20 relative overflow-hidden rounded-xl h-fit">
//       <div className="relative z-10 flex flex-col justify-between items-center h-full px-4 sm:px-6 md:px-10 py-6 text-center">
//         {/* Top Content */}
//         <div className="flex flex-col items-center">
//           {/* Logo */}
//           <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] text-white rounded-full flex items-center justify-center mb-4 shadow-md">
//             <span className="text-lg sm:text-xl md:text-2xl font-bold">GC</span>
//           </div>

//           {/* Welcome Text */}
//           <h1 className="text-lg sm:text-xl md:text-2xl xl:text-3xl font-semibold text-black mb-4">
//             Welcome to Gadget Chaep
//           </h1>

//           {/* Coupon Banner */}
//           <div className="w-full max-w-md">
//             <div className="bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] rounded-2xl p-3 xl:p-4 relative overflow-hidden">
//               {/* Decorative edges */}
            
//               <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
//               </div>
//               <div className="absolute left-0 top-1/1 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
//               </div>
//               <div className="absolute left-0 top-3/4 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
//               </div>

//               {/* right side */}
//               <div className="absolute right-0 top-1/1 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
//               </div>

//               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
//               </div>
              
//               <div className="absolute right-0 top-3/4 -translate-y-1/2 w-2 h-5">
//                 <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
//               </div>

//               {/* Content */}
//               <div className="flex items-center justify-between">
//                 <div className="flex-1 text-left">
//                   <div className="text-white text-xl sm:text-2xl lg:text-3xl font-semibold mb-1">
//                     $15
//                   </div>
//                   <div className="text-white text-sm sm:text-base opacity-90">
//                     Coupon Pack
//                   </div>
//                 </div>
//                 <div>
//                   <Button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 sm:px-5 sm:py-2 rounded-full text-sm sm:text-base font-medium">
//                     Get Now
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Buttons */}
//         <div className="w-full max-w-md flex flex-col gap-3 mt-4">
//           <button className="w-full bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] hover:opacity-95 text-white font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg">
//             Join Free
//           </button>
//           <button className="w-full border border-cyan-700 bg-white hover:bg-cyan-50 text-cyan-800 font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg">
//             Sign In
//           </button>
//         </div>
//       </div>
//     </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default HeroPage


"use client"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { Autoplay, Pagination } from "swiper/modules"
import { useRef, useState } from "react"
import CouponCard from "./CouponCard"
import { Button } from "@/components/ui/button"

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

            {/* New User Promo (1 column on desktop) */}
            <div className="bg-white border relative rounded-lg shadow-md flex flex-col h-full w-full">
              {/* Header strip */}
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-sm sm:text-base md:text-lg px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 rounded-t-lg text-center">
                New User, UP TO 90% Off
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

