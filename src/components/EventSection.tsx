"use client";

import {
  ArrowRight,
  GlassesIcon as Sunglasses,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Countdown from "./events/Countdown";
import { use } from "react";
import { campaignsProps } from "./flash-deals/FlashDeals";
import getDiscount from "@/utils/getDiscount";
import Link from "next/link";

export default function EventSection({ campaignsPromise }: campaignsProps) {
  const data = use(campaignsPromise);
  const campaigns = data?.campaigns || [];
  const seasonalDeals = campaigns.filter(
    (item) => !item.name.includes("Flash") && !item.name.includes("Big")
  )[0];
  




  return (
    <section className="relative group w-11/12 mx-auto min-h-[60vh] overflow-hidden md:mt-6 lg:mt-10 md:rounded-[100px] rounded-3xl">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${seasonalDeals.bg_image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      ></div>

      {/* Floating Elements (same as before, omitted here for brevity) */}

      {/* Header */}
      <div className="relative z-10 mx-auto px-4 md:py-8 pt-8 text-center">
        <h1 className="text-5xl font-black">
          <span
            className="bg-gradient-to-r from-blue-700 via-red-400 to-yellow-400 bg-clip-text text-transparent"
            style={{ fontFamily: '"Pacifico", cursive' }}
          >
            {seasonalDeals.name.split(" ")[0]}
          </span>{" "}
          <span
            className="bg-gradient-to-r from-yellow-400 via-red-400 to-blue-800 bg-clip-text text-transparent"
            style={{ fontFamily: '"Pacifico", cursive' }}
          >
            {seasonalDeals.name.split(" ").slice(1)}
          </span>
        </h1>

        {/* Countdown */}
        <Countdown endDate={seasonalDeals.end_at} />
      </div>

      {/* Swiper Product Slider */}
      <div className="relative xl:w-6xl mx-auto w-11/12 py-6 z-10">
        {/* Navigation Buttons */}
        <div className="absolute cursor-pointer top-1/2 -translate-y-1/2 left-2 lg:-left-16 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="swiper-button-prev-custom p-2 rounded-full border border-white backdrop-blur-sm shadow-md hover:scale-110 transition">
            <ChevronLeft className="w-6 h-6 text-gray-100" />
          </div>
        </div>
        <div className="absolute cursor-pointer top-1/2 -translate-y-1/2 right-2 lg:-right-16 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="swiper-button-next-custom p-2 rounded-full border-white border backdrop-blur-sm shadow-md hover:scale-110 transition">
            <ChevronRight className="w-6 h-6 text-gray-100" />
          </div>
        </div>

        {seasonalDeals?.products?.length ? (
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={25}
            breakpoints={{
              0: { slidesPerView: 2 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
          >
            {seasonalDeals.products.map((product) => (
              <SwiperSlide key={product.id}>
                <Link href={`/products/${product.id}`}>
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden transition-all duration-300 ">
                    <div className="relative xl:h-56 md:h-40 h-28 overflow-hidden">
                      <Image
                        fill
                        src={product.image_path}
                        alt={product.name}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="p-3 pt-1">
                      <h3 className="font-semibold text-lg text-gray-900 mb-1  line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl font-bold text-gray-900">
                          ৳
                          {getDiscount(
                            product.pivot.discount_type,
                            product.retails_price,
                            product.pivot.discount
                          )}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ৳{product.retails_price}
                        </span>
                      </div>
                      <div className="text-xs text-pink-600 font-bold">
                        {product.pivot.discount}
                        {product.pivot.discount_type === "amount"
                          ? "৳"
                          : "%"}{" "}
                        off
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>No Product Available</p>
        )}
      </div>

      {/* CTA Button */}
      <div className="text-center z-10 relative mt-4 mb-10 flex flex-col justify-center items-center ">
        <button className="flex justify-center items-center bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-400 hover:to-blue-500 text-white text-lg md:px-16 px-24 py-3 rounded-full shadow-xl hover:tracking-wider transition-all duration-700">
          UP TO 70% OFF <ArrowRight className="w-5 h-5 ml-2 text-cyan-200" />
        </button>
      </div>
    </section>
  );
}
