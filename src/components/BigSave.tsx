"use client";

import { use, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import FlashDealsCard from "./FlashDealsCard";
import DealsCountdown from "./deals-countdown";
import { campaignsProps } from "./flash-deals/FlashDeals";

export default function BigSave({ campaignsPromise }: campaignsProps) {
  const data = use(campaignsPromise);
  const campaigns = data?.campaigns ?? [];
  const bigSaveDeals = campaigns?.find((item) => item?.name?.includes("Big"));
  console.log({ campaigns, bigSaveDeals });

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Countdown timer effect

  if (!bigSaveDeals) {
    return <p>No Big Saves Avialable</p>;
  }

  return (
    <div className="w-full md:bg-gray-50 text-black pt-4 sm:py-6 md:mt-4 mt-5 sm:mt-5 md:py-14 md:pb-5">
      <div className="w-11/12 mx-auto">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row mb-10">
          {/* Flash Deals Sidebar */}
          <DealsCountdown
            title="Big Saves"
            url="/big-saves"
            image={bigSaveDeals?.bg_image || "no-image.jpg"}
            endDate={bigSaveDeals?.end_at || new Date().toISOString()}
          />

          {/* Products Swiper */}
          <div className="flex-1 relative overflow-hidden">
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

            {bigSaveDeals?.products?.length ? (
              <Swiper
                ref={swiperRef}
                modules={[Navigation, Autoplay]}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                speed={800}
                breakpoints={{
                  320: { slidesPerView: 2, spaceBetween: 10 }, // Show 2+ cards
                  480: { slidesPerView: 2, spaceBetween: 8 }, // Show 2.5 cards
                  640: { slidesPerView: 3, spaceBetween: 12 }, // Increased from 2.2
                  768: { slidesPerView: 4, spaceBetween: 14 }, // Increased from 2.8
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
                {bigSaveDeals.products.map((product, index) => (
                  <SwiperSlide key={product.id}>
                    <div
                      className="transform transition-all duration-300"
                      style={{
                        animation: `slideInUp 0.3s ease-out ${
                          index * 0.1
                        }s both`,
                      }}
                    >
                      <FlashDealsCard product={product} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <p>No Products Available</p>
            )}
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
