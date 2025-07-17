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
import { CreditCard, Truck, Undo2 } from "lucide-react";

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
    <div className="w-full bg-white py-2 sm:py-4 lg:py-4">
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

            <div className="grid grid-cols-3 justify-between justify-items-end w-full mx-auto items-center md:hidden">
             <div className="text-[10px] flex items-center gap-1 font-semibold">
               <Undo2 size={15}></Undo2>
              After Salse Assurense
             </div>
             <div className="text-[10px] flex items-center gap-1 font-semibold">
               <CreditCard size={15}></CreditCard>
              Secure Payment
             </div>
             <div className="text-[10px] flex items-center gap-1 font-semibold">
               <Truck size={15}></Truck>
              Logistic Support
             </div>
            </div>

            {/* Promo Product Swiper */}
            <div className="bg-white md:border relative rounded-lg md:shadow-md flex flex-col w-full group">
              <div className="flex items-center justify-between md:bg-gradient-to-r from-blue-600 to-cyan-600 text-black md:text-white font-semibold text-sm sm:text-base md:text-lg md:px-3 pb-3 rounded-t-lg">
                <div className="flex items-start flex-col">
                  <span>New User, UP TO 90% Off</span>
                  <p className="text-xs font-normal block md:hidden">
                    Lowest price item, free shipping
                  </p>
                </div>
                <div className="bg-white p-1 rounded-full hover:bg-gray-100 cursor-pointer text-blue-600">
                  <IoIosArrowForward size={18} />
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
                  modules={[Navigation, Pagination]}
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
                  pagination={{ clickable: true }}
                  className="bg-white rounded-b-md relative"
                >
                  {/* First Slide */}
                  <SwiperSlide>
                    <div className="grid grid-cols-3 gap-2 md:grid-cols-2 xl:grid-cols-2 md:p-4 pb-0">
                      <div className=" rounded-xl border border-blue-300 bg-gradient-to-b from-[#dbf2ff] to-white p-4 text-center shadow-md relative">
  
  <p className="md:text-sm text-xs font-semibold text-blue-600 mb-1">NEW USERS</p>
  <p className="md:text-sm text-xs font-semibold text-blue-600 mb-2">BENEFITS</p>
  <p className="md:text-3xl text-xl font-bold text-blue-600">$10</p>
  <p className="md:text-sm text-xs text-blue-400 mb-4">Coupon Pack</p>
 <button className="mt-2 px-4 py-1.5 bg-gradient-to-r from-blue-700 to-cyan-400 text-white rounded-full font-semibold md:text-sm text-xs w-full">
  Collect
</button>

</div>


                      {firstSlideProducts.map((item) => (
                        <div
                          key={item.id}
                          className="p-2 border rounded-md shadow-sm text-center hover:shadow transition"
                        >
                          <Image
                            src={item.image_path || "/placeholder.svg"}
                            alt={item.title}
                            width={300}
                            height={300}
                            className="w-full h-32 object-contain rounded"
                          />
                          <div className="mt-2 text-blue-600 font-bold text-sm">
                            ৳{item.retails_price}
                            <span className="text-gray-400 text-xs line-through ml-1">
                              ৳{item.retails_price + 100}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SwiperSlide>

                  {/* Dynamic Slides */}
                  {productChunks.map((chunk, index) => (
                    <SwiperSlide key={index}>
                      <div className="grid grid-cols-3 gap-2 md:grid-cols-2 xl:grid-cols-2 p-4">
                        {chunk.map((item) => (
                          <div
                            key={item.id}
                            className="p-2 border rounded-md shadow-sm text-center hover:shadow transition"
                          >
                            <Image
                              src={item.image_path || "/placeholder.svg"}
                              alt={item.title}
                              width={300}
                              height={300}
                              className="w-full h-32 object-contain rounded"
                            />
                            <div className="mt-2 text-blue-600 font-bold text-sm">
                              ৳{item.retails_price}
                              <span className="text-gray-400 text-xs line-through ml-1">
                                ৳{item.retails_price + 100}
                              </span>
                            </div>
                          </div>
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
