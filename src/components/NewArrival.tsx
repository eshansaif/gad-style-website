"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";


interface ArrivalItem {
  id: string;
  title?: string;
  name?: string;
  image_path: string;
  retails_price: string | number;
  original_price?: string | number;
  discount?: number;
}

interface NewArrivalProps {
  newArrivals: {
    data?: { data?: ArrivalItem[] };
  };
  bannerData?: any; // If needed later
}

export default function NewArrival({ newArrivals }: NewArrivalProps) {
  const products = useMemo(() => {
    const list = newArrivals?.data?.data ?? [];
    return list.map((item) => ({
      id: item.id,
      title: item.title || item.name || "Untitled product",
      currentPrice: Number(item.retails_price) || 0,
      originalPrice:
        item.original_price !== undefined
          ? Number(item.original_price)
          : undefined,
      discount:
        typeof item.discount === "number" ? item.discount : undefined,
      image: item.image_path,
    }));
  }, [newArrivals]);

  const [timeLeft, setTimeLeft] = useState({
    hours: 72,
    minutes: 58,
    seconds: 0,
  });

  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

// Auto flip timer for each slide
useEffect(() => {
  const interval = setInterval(() => {
    const randomIdx = Math.floor(Math.random() * products.length);
    setFlippedIdx((prev) => (prev === randomIdx ? null : randomIdx));
  }, 3000);
  return () => clearInterval(interval);
}, [products]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const showNav = products.length > 1;

  return (
    <div className="w-full md:bg-gray-50 text-black py-4 sm:py-6 mt-4 sm:mt-5">
      <div className="w-11/12 mx-auto">
        
        <div className="flex justify-between mb-3">
          <h4 className="md:text-xl font-semibold text-gray-800 md:mb-4 jamjuree uppercase">New Arrivals</h4>
        <div className="items-center flex gap-1.5">
          <Link className="text-xs hover:scale-105 duration-300 transition ease-linear font-semibold" href='/'>View More</Link>
          <div className="bg-gray-200 p-2 rounded-full">
            <ArrowRight size={13}></ArrowRight>
          </div>
        </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
          <div className="flex-1 relative overflow-hidden">
            {/* Navigation */}
            <Button
              ref={prevRef}
              variant="outline"
              size="icon"
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:scale-110 transition-all rounded-full duration-300 hidden sm:flex ${
                showNav ? "" : "invisible"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              ref={nextRef}
              variant="outline"
              size="icon"
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:scale-110 transition-all rounded-full duration-300 hidden sm:flex ${
                showNav ? "" : "invisible"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Swiper
              modules={[Navigation]}
              loop={showNav}
             
              speed={800}
              breakpoints={{
                320: { slidesPerView: 2, spaceBetween: 10 },
                480: { slidesPerView: 2, spaceBetween: 12 },
                640: { slidesPerView: 3, spaceBetween: 12 },
                768: { slidesPerView: 3, spaceBetween: 14 },
                1024: { slidesPerView: 4, spaceBetween: 14 },
                1280: { slidesPerView: 6, spaceBetween: 14 },
              }}
              navigation={
                showNav
                  ? { prevEl: prevRef.current, nextEl: nextRef.current }
                  : false
              }
              onBeforeInit={(swiper) => {
                if (!showNav) return;
                // @ts-ignore
                swiper.params.navigation.prevEl = prevRef.current;
                // @ts-ignore
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              className="px-2 sm:px-8 py-4"
            >
              {products.map((p, idx) => (
                <SwiperSlide key={`${p.id}-${idx}`}>
                  <div
                    className="bg-white rounded-lg overflow-hidden shadow-sm group
                               hover:shadow-lg hover:-translate-y-1.5 border border-gray-200 transition
                               duration-300 flex flex-col"
                  >
                    {/* Image */}
                   <div className="relative w-full md:aspect-[4/4] aspect-[4/3]  perspective">
  <div
    className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
      flippedIdx === idx ? "rotate-y-180" : ""
    }`}
  >
    {/* Front */}
    <div className="absolute inset-0 backface-hidden">
      <Image
        src={p.image}
        alt={p.title}
        fill
        sizes="(max-width: 640px) 20vw,
               (max-width: 1024px) 33vw,
               16vw"
        className="object-cover rounded-t"
        priority={idx < 2}
      />
    </div>

    {/* Back */}
    <div className="absolute inset-0 rotate-y-180 backface-hidden bg-gradient-to-br from-blue-700 to-cyan-400 text-white flex items-center justify-center text-sm font-semibold rounded">
      🎉 Limited Offer!
    </div>
  </div>

  {p.discount !== undefined && (
    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded z-10">
      {p.discount}% OFF
    </span>
  )}
</div>


                    {/* Body */}
                    <div className="p-3 flex flex-col justify-between grow">
                      <h3 className="text-sm font-medium line-clamp-2 open-sans">{p.title}</h3>
                      <div className="flex items-end gap-2 mt-1">
                        <span className="text-base font-semibold text-gray-900">
                          ${p.currentPrice.toFixed(2)}
                        </span>
                        {p.originalPrice !== undefined &&
                          p.originalPrice > p.currentPrice && (
                            <span className="text-xs line-through text-gray-400">
                              ${p.originalPrice.toFixed(2)}
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Mobile hint */}
            {showNav && (
              <div className="flex justify-center mt-4 sm:hidden">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>Swipe to see more</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
