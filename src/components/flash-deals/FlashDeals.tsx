"use client";

import { useRef, use } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import FlashDealsCard, { productType } from "../FlashDealsCard";
import DealsCountdown from "../deals-countdown";

interface campaigns {
  bg_image: string;
  start_at: string;
  end_at: string;
  name: string;
  id: number;
  products: productType[];
}

interface campaignsResponse {
  success: boolean;
  campaigns?: campaigns[];
}

export type campaignsProps = { campaignsPromise: Promise<campaignsResponse> };

export default function FlashDeals({ campaignsPromise }: campaignsProps) {
  const data = use(campaignsPromise);
  const campaigns = data?.campaigns?.data ?? [];
  // console.log(campaigns);
  const flashDeal = campaigns?.find((item) => item?.name?.includes("Flash"));
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  if (!flashDeal) {
    return <p className="text-center">No Deals Available</p>;
  }
  return (
    <div className="w-full md:bg-gray-50 text-[#fc3450] py-4 sm:py-6 md:mt-5">
      <div className="container">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
          {/* Flash Deals Sidebar */}

          <DealsCountdown
            title={"Flash Deals"}
            image={flashDeal?.bg_image}
            endDate={flashDeal?.end_at || new Date().toString()}
            url="/flash-deals"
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
            {flashDeal?.products?.length ? (
              <Swiper
                ref={swiperRef}
                modules={[Navigation, Autoplay]}
                // slidesPerView={1.2}
                // spaceBetween={12}
                // Show more cards on mobile
                // Reduce space between cards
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
                  320: { slidesPerView: 2, spaceBetween: 10 }, // Show 2+ cards
                  480: { slidesPerView: 2, spaceBetween: 10 }, // Show 2.5 cards
                  640: { slidesPerView: 3, spaceBetween: 12 }, // Increased from 2.2
                  768: { slidesPerView: 3, spaceBetween: 14 }, // Increased from 2.8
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
                {flashDeal?.products.map((product, index) => (
                  <SwiperSlide key={`${product.id}-${index}`}>
                    <div
                      className="transform transition-all duration-300 cursor-pointer"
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
