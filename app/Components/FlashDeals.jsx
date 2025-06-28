"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FlashDealsCard from "./FlashDealsCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Sample product data
const sampleProducts = [
  { id: "1", title: "Designer Cowhide Leather Handbag", currentPrice: 66.22, originalPrice: 74.4, discount: 11, image: "/p-5.jpg" },
  { id: "2", title: "cstam Wholesale 2 in 1 Wireless Charger", currentPrice: 3.94, originalPrice: 4.48, discount: 12, image: "/p1.jpg" },
  { id: "3", title: "New Arrival 1 Pcs Gold Star Bracelet", currentPrice: 8.47, originalPrice: 12.64, discount: 33, image: "/p2.jpg" },
  { id: "4", title: "2025 Summer Print T-Shirt", currentPrice: 35.39, originalPrice: 39.76, discount: 11, image: "/p4.jpg" },
  { id: "5", title: "Cute Key Chain Animal Plush Toys", currentPrice: 1.33, originalPrice: 1.4, discount: 5, image: "/p-8.jpg" },
  { id: "6", title: "USA Stock For Air 4 Gaming Headset", currentPrice: 18.21, originalPrice: 19.17, discount: 5, image: "/p-6.jpg" },
  { id: "7", title: "Leather Casual Shoes Men", currentPrice: 30.32, originalPrice: 33.69, discount: 10, image: "/p2.jpg" },
  { id: "8", title: "Wireless Bluetooth Earphones", currentPrice: 25.99, originalPrice: 35.99, discount: 28, image: "/p-6.jpg" },
];

export default function FlashDeals() {
  const [timeLeft, setTimeLeft] = useState({ hours: 72, minutes: 58, seconds: 0 });
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        else if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        else if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-gray-50 text-black py-6 mt-5">
      <div className="max-w-11/12 mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Flash Deals Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-gradient-to-br from-blue-400 to-blue-900 rounded-2xl p-6 text-black h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-4">Flash Deals</h2>
                <div className="mb-6">
                  <p className="text-sm opacity-90 mb-3">Ends In</p>
                  <div className="flex gap-2">
                    <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
                      <div className="text-lg font-bold">{timeLeft.hours.toString().padStart(2, "0")}</div>
                    </div>
                    <div className="flex items-center text-lg font-bold">:</div>
                    <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
                      <div className="text-lg font-bold">{timeLeft.minutes.toString().padStart(2, "0")}</div>
                    </div>
                    <div className="flex items-center text-lg font-bold">:</div>
                    <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 text-center min-w-[50px]">
                      <div className="text-lg font-bold">{timeLeft.seconds.toString().padStart(2, "0")}</div>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="secondary"
                className="bg-white text-blue-500 hover:bg-gray-100 font-semibold rounded-full"
              >
                View All →
              </Button>
            </div>
          </div>

          {/* Products Swiper */}
          <div className="flex-1 relative overflow-hidden">
            {/* Navigation Buttons */}
            <Button
              ref={prevRef}
              variant="outline"
              size="icon"
              className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              ref={nextRef}
              variant="outline"
              size="icon"
              className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Swiper
              modules={[Navigation]}
              slidesPerView={2}
              spaceBetween={16}
              breakpoints={{
                640: { slidesPerView: 2.5 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              className="px-8 py-4"
            >
              {sampleProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <FlashDealsCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
