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
import { ArrowRight, CreditCard, Truck, Undo2 } from "lucide-react";

// Interfaces
interface SliderData {
  status: number;
  data: Array<{
    image_path: string[];
  }>;
}

interface HeroPageProps {
  slider: SliderData;
  products: any;
}

const fallbackSlider = [
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
];

const FlippingCard = ({ item }) => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, Math.random() * 3000 + 3000); // Random 3–6 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="p-2 border bg-white rounded-md shadow-sm text-center hover:shadow transition"
    >
      <div className="relative w-full h-28 perspective">
        <div
          className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front Side */}
          <div className="absolute w-full h-full backface-hidden">
            <Image
              src={item.image_path || "/placeholder.svg"}
              alt={item.title}
              width={300}
              height={300}
              className="w-full h-28 object-contain rounded"
            />
          </div>

          {/* Back Side */}
          <div className="absolute w-full h-full rotate-y-180 backface-hidden bg-gradient-to-br from-cyan-400 to-blue-700 text-white flex items-center justify-center text-xs font-semibold rounded">
            {/* You can customize this part */}
            <p className="px-2">Special Offer! 🎁</p>
          </div>
        </div>
      </div>

      <div className="mt-2 text-blue-600 font-bold text-sm">
        ৳{item.retails_price}
        <span className="text-gray-400 text-xs line-through ml-1">
          ৳{item.retails_price + 100}
        </span>
      </div>
    </div>
  );
};


const HeroPage = ({ slider, products }: HeroPageProps) => {
  const sliderData =
    slider[0]?.image_path?.length > 0 ? slider[0].image_path : fallbackSlider;

  const allProducts = products?.data?.data?.slice(0, 7) || [];

  const [chunkSize, setChunkSize] = useState(3);
  const [isMobile, setIsMobile] = useState(false);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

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

  const chunkArray = (arr: any[], size: number) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const productChunks = chunkArray(remainingProducts, chunkSize);

  return (
    <div className="w-full md:bg-white py-2 sm:py-4 lg:py-4">
      <div className="w-11/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 xl:gap-6 md:auto-rows-fr">
          {/* Slider + Promo */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Hero Banner Slider */}
            <div className="h-[35vh] sm:h-[45vh] lg:h-full lg:col-span-2 relative overflow-hidden rounded-xl sm:rounded-2xl hidden md:block">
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

            

            {/* Promo Product Swiper */}
            <div className="md:bg-white md:border relative rounded-lg md:shadow-md flex flex-col w-full group">
              <div className="flex md:items-center justify-between md:bg-gradient-to-r from-blue-600 to-cyan-600 text-black md:text-white font-semibold text-base md:text-lg md:px-3 pb-4 rounded-t-lg pt-2">
                <div className="flex items-start flex-col">
                  <span className="font-medium">New User, Up To <span className="text-blue-500 font-bold md:text-white">90%</span> Off</span>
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
              <div className="w-full relative md:px-2 pb-4">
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
                      swiper.params.navigation.prevEl = prevRef.current;
                      swiper.params.navigation.nextEl = nextRef.current;
                    }
                  }}
                  // pagination={{ clickable: true }}
                  className="md:bg-white rounded-b-md relative "
                >
                  {/* First Slide */}
                  <SwiperSlide>
                    <div className="grid grid-cols-3 gap-2 md:grid-cols-2 xl:grid-cols-2 md:p-4 pb-0 mr-2">
                      <div className=" relative rounded-md bg-gradient-to-b from-blue-700 to-blue-500 px-1 text-center shadow-lg overflow-hidden">
  {/* White container for the coupon text only */}
  <div className="bg-white mt-1 rounded-b-3xl md:pt-4 pt-3 md:pb-3 pb-2 mx-auto">
    {/* Optional side notches */}
    <div className="absolute z-10 left-[-5] top-12 md:top-14 w-4 h-4 bg-blue-700 rounded-full"></div>
    <div className="absolute z-10 right-[-5] top-12 md:top-14 w-4 h-4 bg-blue-700 rounded-full"></div>

    {/* <hr className="absolute mt-0.5 md:top-[3.8rem] top-[3.2rem] border-dashed w-full border-t border-blue-800 opacity-80" /> */}


    <p className="md:text-sm text-xs font-semibold text-blue-800 leading-tight">NEW USERS</p>
    <p className="md:text-sm text-xs font-semibold text-blue-800 leading-tight mb-2">BENEFITS</p>

    <p className="md:text-2xl text-lg font-bold text-blue-800">$10</p>
    <p className="md:text-sm text-xs text-blue-700/80">Coupon Pack</p>
  </div>

  {/* Collect button outside white box, directly on gradient */}
  <button className="mt-3 md:mt-2 md:mb-2 mb-1 rounded-full bg-white text-blue-800 md:text-sm text-xs font-semibold py-1 w-11/12 mx-auto">
    Collect
  </button>
</div>



                      {firstSlideProducts.map((item) => (
                       <FlippingCard key={item.id} item={item} />
                      ))}
                    </div>
                  </SwiperSlide>

                  {/* Dynamic Slides */}
                  {productChunks.map((chunk, index) => (
                    <SwiperSlide key={index}>
                      <div className="grid grid-cols-3 gap-2 md:grid-cols-2 xl:grid-cols-2 md:p-4">
                        {chunk.map((item) => (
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
