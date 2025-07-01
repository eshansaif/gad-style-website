// "use client";

// import { useState, useEffect, useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import FlashDealsCard from "./FlashDealsCard";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";

// // Sample product data
// const sampleProducts = [
//   { id: "1", title: "Designer Cowhide Leather Handbag", currentPrice: 66.22, originalPrice: 74.4, discount: 11, image: "/p-5.jpg" },
//   { id: "2", title: "cstam Wholesale 2 in 1 Wireless Charger", currentPrice: 3.94, originalPrice: 4.48, discount: 12, image: "/p1.jpg" },
//   { id: "3", title: "New Arrival 1 Pcs Gold Star Bracelet", currentPrice: 8.47, originalPrice: 12.64, discount: 33, image: "/p2.jpg" },
//   { id: "4", title: "2025 Summer Print T-Shirt", currentPrice: 35.39, originalPrice: 39.76, discount: 11, image: "/p4.jpg" },
//   { id: "5", title: "Cute Key Chain Animal Plush Toys", currentPrice: 1.33, originalPrice: 1.4, discount: 5, image: "/p-8.jpg" },
//   { id: "6", title: "USA Stock For Air 4 Gaming Headset", currentPrice: 18.21, originalPrice: 19.17, discount: 5, image: "/p-6.jpg" },
//   { id: "7", title: "Leather Casual Shoes Men", currentPrice: 30.32, originalPrice: 33.69, discount: 10, image: "/p2.jpg" },
//   { id: "8", title: "Wireless Bluetooth Earphones", currentPrice: 25.99, originalPrice: 35.99, discount: 28, image: "/p-6.jpg" },
// ];

// export default function FlashDeals() {
//   const [timeLeft, setTimeLeft] = useState({ hours: 72, minutes: 58, seconds: 0 });
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);

//   // Countdown timer effect
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
//         else if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
//         else if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
//         return prev;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="w-full bg-gray-50 text-black py-6 mt-5">
//       <div className="max-w-11/12 mx-auto">
//         <div className="flex flex-col lg:flex-row gap-6">
//           {/* Flash Deals Sidebar */}
//           <div className="lg:w-64 flex-shrink-0">
//             <div className="bg-gradient-to-br from-blue-400 to-blue-900 rounded-2xl p-6 text-black h-full min-h-[200px] flex flex-col justify-between">
//               <div>
//                 <h2 className="text-2xl font-bold mb-4">Flash Deals</h2>
//                 <div className="mb-6">
//                   <p className="text-sm opacity-90 mb-3">Ends In</p>
//                   <div className="flex gap-2">
//                     <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
//                       <div className="text-lg font-bold">{timeLeft.hours.toString().padStart(2, "0")}</div>
//                     </div>
//                     <div className="flex items-center text-lg font-bold">:</div>
//                     <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
//                       <div className="text-lg font-bold">{timeLeft.minutes.toString().padStart(2, "0")}</div>
//                     </div>
//                     <div className="flex items-center text-lg font-bold">:</div>
//                     <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
//                       <div className="text-lg font-bold">{timeLeft.seconds.toString().padStart(2, "0")}</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <Button
//                 variant="secondary"
//                 className="bg-white text-blue-500 hover:bg-gray-100 font-semibold rounded-full"
//               >
//                 View All →
//               </Button>
//             </div>
//           </div>

//           {/* Products Swiper */}
//           <div className="flex-1 relative overflow-hidden">
//             {/* Navigation Buttons */}
//             <Button
//               ref={prevRef}
//               variant="outline"
//               size="icon"
//               className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50"
//             >
//               <ChevronLeft className="h-4 w-4" />
//             </Button>

//             <Button
//               ref={nextRef}
//               variant="outline"
//               size="icon"
//               className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50"
//             >
//               <ChevronRight className="h-4 w-4" />
//             </Button>

//             <Swiper
//               modules={[Navigation]}
//               slidesPerView={2}
//               spaceBetween={16}
//               breakpoints={{
//                 640: { slidesPerView: 2.5 },
//                 768: { slidesPerView: 3 },
//                 1024: { slidesPerView: 4 },
//                 1280: { slidesPerView: 5 },
//               }}
//               navigation={{
//                 prevEl: prevRef.current,
//                 nextEl: nextRef.current,
//               }}
//               onBeforeInit={(swiper) => {
//                 swiper.params.navigation.prevEl = prevRef.current;
//                 swiper.params.navigation.nextEl = nextRef.current;
//               }}
//               className="px-8 py-4"
//             >
//               {sampleProducts.map((product) => (
//                 <SwiperSlide key={product.id}>
//                   <FlashDealsCard product={product} />
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FlashDealsCard from "./FlashDealsCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Sample product data
const sampleProducts = [
  {
    id: "1",
    title: "Designer Cowhide Leather Handbag",
    currentPrice: 66.22,
    originalPrice: 74.4,
    discount: 11,
    image: "/p-5.jpg",
  },
  {
    id: "2",
    title: "Custom Wholesale 2 in 1 Wireless Charger",
    currentPrice: 3.94,
    originalPrice: 4.48,
    discount: 12,
    image: "/p1.jpg",
  },
  {
    id: "3",
    title: "New Arrival 1 Pcs Gold Star Bracelet",
    currentPrice: 8.47,
    originalPrice: 12.64,
    discount: 33,
    image: "/p2.jpg",
  },
  {
    id: "4",
    title: "2025 Summer Print T-Shirt",
    currentPrice: 35.39,
    originalPrice: 39.76,
    discount: 11,
    image: "/p4.jpg",
  },
  {
    id: "5",
    title: "Cute Key Chain Animal Plush Toys",
    currentPrice: 1.33,
    originalPrice: 1.4,
    discount: 5,
    image: "/p-8.jpg",
  },
  {
    id: "6",
    title: "USA Stock For Air 4 Gaming Headset",
    currentPrice: 18.21,
    originalPrice: 19.17,
    discount: 5,
    image: "/p-6.jpg",
  },
  {
    id: "7",
    title: "Leather Casual Shoes Men",
    currentPrice: 30.32,
    originalPrice: 33.69,
    discount: 10,
    image: "/p2.jpg",
  },
  {
    id: "8",
    title: "Wireless Bluetooth Earphones",
    currentPrice: 25.99,
    originalPrice: 35.99,
    discount: 28,
    image: "/p-6.jpg",
  },
  {
    id: "9",
    title: "Designer Cowhide Leather Handbag",
    currentPrice: 66.22,
    originalPrice: 74.4,
    discount: 11,
    image: "/p-5.jpg",
  },
  {
    id: "10",
    title: "Custom Wholesale 2 in 1 Wireless Charger",
    currentPrice: 3.94,
    originalPrice: 4.48,
    discount: 12,
    image: "/p1.jpg",
  },
  {
    id: "11",
    title: "New Arrival 1 Pcs Gold Star Bracelet",
    currentPrice: 8.47,
    originalPrice: 12.64,
    discount: 33,
    image: "/p2.jpg",
  },
  {
    id: "12",
    title: "2025 Summer Print T-Shirt",
    currentPrice: 35.39,
    originalPrice: 39.76,
    discount: 11,
    image: "/p4.jpg",
  },
  {
    id: "13",
    title: "Cute Key Chain Animal Plush Toys",
    currentPrice: 1.33,
    originalPrice: 1.4,
    discount: 5,
    image: "/p-8.jpg",
  },
  {
    id: "14",
    title: "USA Stock For Air 4 Gaming Headset",
    currentPrice: 18.21,
    originalPrice: 19.17,
    discount: 5,
    image: "/p-6.jpg",
  },
  {
    id: "15",
    title: "Leather Casual Shoes Men",
    currentPrice: 30.32,
    originalPrice: 33.69,
    discount: 10,
    image: "/p2.jpg",
  },
  {
    id: "16",
    title: "Wireless Bluetooth Earphones",
    currentPrice: 25.99,
    originalPrice: 35.99,
    discount: 28,
    image: "/p-6.jpg",
  },
];

export default function FlashDeals() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 72,
    minutes: 58,
    seconds: 0,
  });
  const [isHovered, setIsHovered] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        else if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        else if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-gray-50 text-black py-4 sm:py-6 mt-4 sm:mt-5">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
          {/* Flash Deals Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            {/* Mobile Layout - Horizontal */}
            <div className="lg:hidden bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-3 text-white shadow-lg mb-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-lg font-bold mb-1">Flash Deals</h2>
                  <p className="text-xs opacity-90">Ends In</p>
                </div>
                <div className="flex items-center gap-1">
                  <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
                    <div className="text-black text-sm font-bold">
                      {timeLeft.hours.toString().padStart(2, "0")}
                    </div>
                    <div className="text-xs text-black opacity-75">H</div>
                  </div>
                  <div className="text-black text-sm font-bold">:</div>
                  <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
                    <div className="text-black text-sm font-bold">
                      {timeLeft.minutes.toString().padStart(2, "0")}
                    </div>
                    <div className="text-xs text-black opacity-75">M</div>
                  </div>
                  <div className="text-black text-sm font-bold">:</div>
                  <div className="bg-white bg-opacity-20 rounded-md px-2 py-1 text-center min-w-[35px]">
                    <div className="text-black text-sm font-bold">
                      {timeLeft.seconds.toString().padStart(2, "0")}
                    </div>
                    <div className="text-xs text-black opacity-75">S</div>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 hover:scale-105 ml-3 text-xs px-3 py-1"
                >
                  View All
                </Button>
              </div>
            </div>

            {/* Desktop Layout - Vertical */}
            <div className="hidden lg:block bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-4 sm:p-6 text-white h-full min-h-[180px] sm:min-h-[200px] flex flex-col justify-between shadow-lg">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  Flash Deals
                </h2>
                <div className="mb-4 sm:mb-6">
                  <p className="text-sm opacity-90 mb-2 sm:mb-3">Ends In</p>
                  <div className="flex gap-1 sm:gap-2">
                    <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                      <div className="text-black text-base sm:text-lg font-bold">
                        {timeLeft.hours.toString().padStart(2, "0")}
                      </div>
                    </div>
                    <div className="flex items-center text-black text-base sm:text-lg font-bold">
                      :
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                      <div className="text-black text-base sm:text-lg font-bold">
                        {timeLeft.minutes.toString().padStart(2, "0")}
                      </div>
                    </div>
                    <div className="flex items-center text-black text-base sm:text-lg font-bold">
                      :
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-center min-w-[40px] sm:min-w-[50px]">
                      <div className="text-black text-base sm:text-lg font-bold">
                        {timeLeft.seconds.toString().padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 hover:scale-105"
              >
                View All →
              </Button>
            </div>
          </div>

          {/* Products Swiper */}
          <div
            className="flex-1 relative overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Navigation Buttons - Hidden on mobile */}
            <Button
              ref={prevRef}
              variant="outline"
              size="icon"
              className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:scale-110 transition-all duration-300 hidden sm:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              ref={nextRef}
              variant="outline"
              size="icon"
              className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:scale-110 transition-all duration-300 hidden sm:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Swiper
              ref={swiperRef}
              modules={[Navigation, Autoplay]}
              // slidesPerView={1.2}
              // spaceBetween={12}
              slidesPerView={1.6} // Show more cards on mobile
              spaceBetween={8} // Reduce space between cards
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              speed={800}
              // breakpoints={{
              //   320: { slidesPerView: 1.1, spaceBetween: 8 },
              //   480: { slidesPerView: 1.3, spaceBetween: 10 },
              //   640: { slidesPerView: 2.2, spaceBetween: 16 },
              //   768: { slidesPerView: 2.8, spaceBetween: 16 },
              //   1024: { slidesPerView: 4, spaceBetween: 16 },
              //   1280: { slidesPerView: 5, spaceBetween: 16 },
              // }}
              breakpoints={{
                320: { slidesPerView: 1.8, spaceBetween: 6 }, // Show 2+ cards
                480: { slidesPerView: 2.5, spaceBetween: 8 }, // Show 2.5 cards
                640: { slidesPerView: 3.2, spaceBetween: 12 }, // Increased from 2.2
                768: { slidesPerView: 3.8, spaceBetween: 14 }, // Increased from 2.8
                1024: { slidesPerView: 4, spaceBetween: 16 },
                1280: { slidesPerView: 5, spaceBetween: 16 },
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              // className="px-1 sm:px-8 py-4"
              className="px-2 sm:px-8 py-4"
            >
              {sampleProducts.map((product, index) => (
                <SwiperSlide key={`${product.id}-${index}`}>
                  <div
                    className="transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl"
                    style={{
                      animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    <FlashDealsCard product={product} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Mobile scroll indicator */}
            <div className="flex justify-center mt-2 sm:hidden">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <span>Swipe to see more</span>
                <ChevronRight size={12} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .swiper-slide {
          transition: all 0.3s ease;
        }

        .swiper-slide:hover {
          z-index: 2;
        }
      `}</style>
    </div>
  );
}
