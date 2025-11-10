"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useEffect, useRef, useState } from "react";
import CouponCard from "./CouponCard";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { ArrowRight } from "lucide-react";
import FlippingCard, { product } from "@/components/FlippingCard";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { getCoupons, getCustomerCoupons } from "@/lib/get-coupons";
import { FadeLoader } from "react-spinners";
import { userId } from "@/app/(products)/products/[id]/layout";
import axios from "axios";

interface SliderData {
  status: number;
  autoPlay: number;
  autoPlayInterval: number;
  sliders: Array<{
    image_path: string;
    id: number;
    title: string;
    link: string | null;
  }>;
}

interface HeroPageProps {
  slider: SliderData;
  products: product[];
}

const HeroPage = ({ slider, products }: HeroPageProps) => {
  const sliderData = slider?.sliders?.length > 0 ? slider.sliders : [];
  const allProducts = products.length ? products.slice(0, 7) : [];
  const { data: session, status } = useSession();
  const customerId = session?.customer?.id;

  const [chunkSize, setChunkSize] = useState(3);
  const [isMobile, setIsMobile] = useState(false);

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const updateResponsiveValues = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setChunkSize(width >= 1024 ? 4 : 3);
    };

    updateResponsiveValues();
    window.addEventListener("resize", updateResponsiveValues);
    return () => window.removeEventListener("resize", updateResponsiveValues);
  }, []);

  const firstSlideProducts = allProducts.slice(0, isMobile ? 2 : 3);
  const remainingProducts = allProducts.slice(3);

  const chunkArray = <T,>(arr: T[], size: number): T[][] => {
    const chunks: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const productChunks = chunkArray<product>(remainingProducts, chunkSize);

  const handleSignInClick = () => {
    // Dispatch custom event to open the modal
    window.dispatchEvent(new CustomEvent("openSignInModal"));
  };

  // coupon

  const [coupon, setCoupon] = useState(null);
  const [isCollecting, setIsCollecting] = useState(false);
  const [collected, setCollected] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const coupons = await getCoupons(userId);
      setCoupon(coupons?.[1] || null);
    };

    fetchData();
  }, [userId]);

  useEffect(() => {
    const checkIfCollected = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API}/public/get-customer-coupon/${customerId}`
        );
        const collectedCoupons = res.data?.data || [];

        // Check if this coupon code exists in the collected coupons list
        const alreadyCollected = collectedCoupons.some(
          (item) => item.coupon_code === coupon?.coupon_code
        );

        if (alreadyCollected) {
          setCollected(true);
        }
      } catch (error) {
        console.error("Error checking collected coupons:", error);
      }
    };

    if (customerId && coupon?.coupon_code) {
      checkIfCollected();
    }
  }, [customerId, coupon?.coupon_code]);

  // ✅ Handle Collect button click
  const handleCollect = async (couponCode) => {
    try {
      setIsCollecting(true);

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API}/public/collect-coupon`,
        {
          coupon_code: couponCode,
          customer_id: customerId,
          user_id: userId,
        }
      );

      console.log("Coupon collected:", res.data);
      setCollected(true);
    } catch (error) {
      console.error("Error collecting coupon:", error);
    } finally {
      setIsCollecting(false);
    }
  };

  return (
    <div className="w-full md:bg-white py-2 sm:py-4 lg:py-4">
      <div className="w-11/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 xl:gap-6 md:auto-rows-fr">
          {/* Slider + Promo */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Hero Banner Slider */}
            <div className="h-[35vh] sm:h-[45vh] lg:h-full lg:col-span-2 relative overflow-hidden rounded-xl sm:rounded-2xl hidden md:block">
              <Swiper
                autoplay={
                  slider?.autoPlay
                    ? {
                        delay: slider?.autoPlayInterval,
                        disableOnInteraction: false,
                      }
                    : false
                }
                loop
                speed={700}
                pagination={{ dynamicBullets: true, clickable: true }}
                modules={[...(slider?.autoPlay ? [Autoplay] : []), Pagination]}
                className="w-full h-full custom-swiper"
              >
                {sliderData.map((item, idx) => (
                  <SwiperSlide key={idx} className="relative w-full h-full">
                    <Link href={item.link ? item.link : "#"}>
                      <Image
                        src={
                          item.image_path ||
                          "/placeholder.svg?height=400&width=800"
                        }
                        alt={`slide ${idx + 1}`}
                        fill
                        className="object-cover"
                        priority={idx === 0}
                      />
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Promo Product Swiper */}
            <div className="md:bg-white md:border relative rounded-lg md:shadow-md flex flex-col w-full group">
              <div className="flex md:items-center justify-between md:bg-gradient-to-r from-blue-600 to-cyan-600 text-black md:text-white font-semibold text-base md:text-lg md:px-3 pb-4 rounded-t-lg pt-2">
                <div className="flex items-start flex-col">
                  <span className="font-medium">
                    New User, Up To{" "}
                    <span className="text-blue-500 font-bold md:text-white">
                      90%
                    </span>
                     Off
                  </span>
                  <p className="text-xs font-normal block md:hidden">
                    Lowest price item, free shipping
                  </p>
                </div>
                <div className="md:bg-white p-1 rounded-full hover:bg-gray-100 cursor-pointer md:text-blue-600">
                  <IoIosArrowForward className="hidden md:block" size={18} />
                  <ArrowRight className="md:hidden block" size={18} />
                </div>
              </div>

              {/* Custom Nav Buttons (only show on large screen and hover) */}
              <div className="w-full relative md:px-2">
                <button
                  ref={prevRef}
                  className="hidden cursor-pointer lg:flex items-center justify-center absolute top-1/2 left-1 -translate-y-1/2 z-10 p-1 py-4 border rounded-lg bg-white text-gray-500 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <IoIosArrowBack size={20} />
                </button>
                <button
                  ref={nextRef}
                  className="hidden cursor-pointer lg:flex items-center justify-center absolute top-1/2 right-1 -translate-y-1/2 z-10 p-1 py-4 rounded-lg bg-white text-gray-500 shadow-xl border opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <IoIosArrowForward size={20} />
                </button>

                <Swiper
                  modules={[Navigation]}
                  navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }}
                  onBeforeInit={(swiper) => {
                    if (typeof swiper.params.navigation !== "boolean") {
                      const nav = swiper.params.navigation as {
                        prevEl: HTMLElement | null;
                        nextEl: HTMLElement | null;
                      };
                      nav.prevEl = prevRef.current;
                      nav.nextEl = nextRef.current;
                    }
                  }}
                  // pagination={{ clickable: true }}
                  className="md:bg-white rounded-b-md relative "
                >
                  {/* First Slide */}
                  <SwiperSlide>
                    <div className="grid grid-cols-3 gap-2 md:grid-cols-2 xl:grid-cols-2 md:p-4 pb-0 mr-2">
                      <div className=" relative rounded-md bg-gradient-to-b from-blue-700 to-blue-500 px-1 text-center shadow-lg overflow-hidden">
                        <div className="bg-white mt-1 rounded-b-3xl md:pt-4 pt-3 md:pb-3 pb-2 mx-auto">
                          <div className="absolute z-10 left-[-5] top-12 md:top-14 w-4 h-4 bg-blue-700 rounded-full"></div>
                          <div className="absolute z-10 right-[-5] top-12 md:top-14 w-4 h-4 bg-blue-700 rounded-full"></div>

                          {/* <hr className="absolute mt-0.5 md:top-[3.8rem] top-[3.2rem] border-dashed w-full border-t border-blue-800 opacity-80" /> */}

                          <p className="md:text-sm text-xs font-semibold text-blue-800 leading-tight">
                            {coupon?.coupon_name || "New user benifits"}
                          </p>

                          <p className="md:text-2xl text-lg font-bold text-blue-800">
                            ৳{coupon?.amount || 0}
                          </p>
                          <p className="md:text-sm text-xs text-blue-700/80">
                            Coupon Pack
                          </p>
                        </div>

                        <button
                          disabled={isCollecting || collected}
                          onClick={() =>
                            status === "authenticated"
                              ? handleCollect(coupon?.coupon_code)
                              : handleSignInClick()
                          }
                          className={`mt-3 md:mt-5 md:mb-2 mb-1  rounded-full md:text-sm text-xs font-semibold py-1 w-11/12 mx-auto transition-all duration-200 ${
                            collected
                              ? "bg-gray-50 text-blue-700 cursor-not-allowed"
                              : "bg-white text-blue-800 hover:bg-blue-50 cursor-pointer"
                          }`}
                        >
                          {isCollecting
                            ? "Collecting..."
                            : collected
                            ? "Collected"
                            : "Collect"}
                        </button>
                      </div>

                      {firstSlideProducts.map((item: product) => (
                        <FlippingCard key={item.id} item={item} />
                      ))}
                    </div>
                  </SwiperSlide>

                  {/* Dynamic Slides */}
                  {productChunks.map((chunk, index) => (
                    <SwiperSlide key={index}>
                      <div className="grid grid-cols-3 gap-2 md:gap-3 md:grid-cols-2 xl:grid-cols-2 md:p-4">
                        {chunk.map((item: product) => (
                          <FlippingCard key={item.id} item={item} />
                        ))}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>

          {/* Coupon Card */}
          <div className="col-span-1 md:flex justify-center items-start md:h-full h-fit hidden">
            <CouponCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroPage;
