"use client";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import { Search } from "lucide-react";
import noImg from "../../public/no-image.jpg";
import { useCallback, useRef, useState } from "react";
import CouponCard from "./CouponCard";
import 'swiper/css/pagination';

  const products = [
    { id: 1, image: "/p1.jpg", price: "$4.90", original: "$31.09" },
    { id: 2, image: "/p2.jpg", price: "$9.90", original: "$24.91" },
    { id: 3, image: "/p3.jpg", price: "$9.90", original: "$46.32" },
    { id: 4, image: "/p4.jpg", price: "$22.90", original: "$83.46" },
  ];

const HeroPage = ({ slider }) => {
  const swiperRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchResultsRef = useRef(null);
  const [focused, setfocused] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [keyword, setKeyword] = useState("");

  const handleClose = useCallback(
    (e) => {
      if (
        searchInputRef.current &&
        searchResultsRef.current &&
        (searchInputRef.current.contains(e.target) ||
          searchResultsRef.current.contains(e.target))
      ) {
        return;
      }
      setShowBar(false);
    },
    [searchInputRef, searchResultsRef]
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setKeyword(value);
    if (value.trim() === "") {
      setShowBar(false);
      return;
    }
    setShowBar(true);
  };

  return (
    <div className="w-11/12 mx-auto h-[70vh] bg-white flex overflow-hidden">
      {/* === Left Side Swiper Slider === */}
      <div className="w-full md:w-[60%] h-full relative group overflow-hidden rounded-2xl mt-2">
        <Swiper
          direction="horizontal"
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          speed={700}
          pagination={{
          dynamicBullets: true,
          clickable: true
        }}
          modules={[Autoplay, Pagination]}
          className="w-full h-full mySwiper"
        >
          {slider.status === 200 &&
            slider?.data.length > 0 &&
            slider.data[0].image_path.map((img, idx) => (
              <SwiperSlide key={idx} className="relative w-full h-full">
                <Image
                  unoptimized
                  src={img}
                  alt="slide"
                  fill
                  className="object-cover w-full h-full"
                />
              </SwiperSlide>
            ))}
        </Swiper>

        {/* Overlay & Search */}
        
      </div>

      {/* === Right Side Content === */}
         <div className="w-3/5 flex items-start mx-auto justify-between p-4 pr-0 gap-3 space-y-4">

      {/* === New User Promo Section === */}
      <div className="bg-white rounded-lg shadow-sm w-2/4 h-full">
        <div className="bg-gradient-to-r from-blue-800 to-gray-800 text-white font-semibold text-lg px-4 py-3 pb-4 rounded-t-xl">
          New User, UP TO 90% Off
        </div>
        <div className="grid grid-cols-2 overflow-x-auto justify-center items-center gap-3 p-3 scrollbar-hide relative bottom-2 bg-white rounded-xl">
          {products.map((item) => (
            <div key={item.id} className="text-start">
              <Image
                src={item.image}
                alt="product"
                width={100}
                height={100}
                className="rounded h-40 w-xl"
              />
              <p className="text-blue-600 text-sm font-semibold mt-1">
                {item.price}{" "}
                <span className="line-through text-xs text-gray-400 ml-1">
                  {item.original}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>


      <div className="w-2/4">
         
      
     

      <CouponCard></CouponCard>
      

      </div>

    </div>
    </div>
  );
};

export default HeroPage;
