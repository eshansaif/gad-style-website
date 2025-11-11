"use client";
import { useEffect, useState } from "react";
import { Tabs } from "@/components/ui/tabs";
import { getFeaturedCategories } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { noImage } from "@/app/(products)/products/[id]/layout";

type category = {
  id: number;
  name: string;
  description: string | null;
  image_url: string;
  banner: string;
  is_featured: number;
  user_id: number;
};

type categoryProps = {
  activeCategoryId: number;
  setActiveCategoryId: (id: number) => void;
  tabsRef: React.RefObject<HTMLDivElement | null>;
};

export default function CategoryTabs({
  activeCategoryId,
  setActiveCategoryId,
  tabsRef,
} : categoryProps) {
  const [scrolled, setScrolled] = useState(false);

  const { data: featuredCategories } = useQuery({
    queryKey: ["featured_categories"],
    queryFn: async () => getFeaturedCategories(),
  });

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const originalTop = rect.top + window.scrollY;
    const handleScroll = () => {
      if (window.scrollY > originalTop - 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div
      ref={tabsRef}
      className={`transition-all duration-300 ${
        scrolled
          ? " sticky top-12 lg:top-20 bg-white rounded-none w-full"
          : "  rounded-full"
      }  mb-10 z-10 lg:shadow-xl  w-11/12 mx-auto`}
    >
      <div className="p-3 md:w-full ">
        <Tabs className="w-full open-sans">
          <Swiper slidesPerView={"auto"} spaceBetween={8} className="w-full">
            {/* "For You" tab */}
            <SwiperSlide className="!w-auto">
              <>
                <button
                  onClick={() => setActiveCategoryId(0)}
                  className={`hidden lg:flex flex-col lg:flex-row items-center gap-2 h-full rounded-full text-sm font-medium transition-all py-3 lg:py-1 text-wrap px-2  cursor-pointer ${
                    activeCategoryId === 0
                      ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white font-semibold"
                      : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <Image
                    src="/9.png"
                    alt="for-you"
                    width={40}
                    height={40}
                    className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                  />
                  <h5 className="text-[11px] md:text-sm text-center">
                    For You
                  </h5>
                </button>

                <button
                  onClick={() => setActiveCategoryId(0)}
                  className={`lg:hidden flex flex-col lg:flex-row items-center gap-2  rounded-full text-sm font-medium transition-all py-3 lg:py-1 text-wrap px-2  cursor-pointer ${
                    activeCategoryId === 0
                      ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white font-semibold"
                      : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {!scrolled ? (
                    <Image
                      src="/9.png"
                      alt="for-you"
                      width={40}
                      height={40}
                      className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                    />
                  ) : (
                    ""
                  )}
                  <h5 className="text-[11px] md:text-sm text-center">
                    For You
                  </h5>
                </button>
              </>
            </SwiperSlide>

            {/* Dynamic categories */}
            {featuredCategories?.data?.map((c: category) => (
              <SwiperSlide key={c.id} className="!w-auto">
                <button
                  onClick={() => setActiveCategoryId(c.id)}
                  className={`hidden lg:flex flex-col lg:flex-row items-center gap-2 rounded-full text-sm font-medium transition-all py-3 h-full lg:py-1 px-2 lg:w-full cursor-pointer ${
                    activeCategoryId === c.id
                      ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white  font-semibold"
                      : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {c.image_url && (
                    <Image
                      src={c.image_url || noImage}
                      alt={c.name}
                      width={35}
                      height={35}
                      className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                    />
                  )}
                  <h5 className="text-[11px] md:text-sm text-center lg:text-nowrap">
                    {c.name}
                  </h5>
                </button>
                <button
                  onClick={() => setActiveCategoryId(c.id)}
                  className={`lg:hidden flex flex-col lg:flex-row items-center gap-2 rounded-full text-sm font-medium transition-all py-3 h-full lg:py-1 px-2 lg:w-full cursor-pointer ${
                    activeCategoryId === c.id
                      ? "bg-gradient-to-r from-gray-800/90 to-blue-600 lg:bg-gradient-to-r lg:from-blue-600 lg:to-cyan-600 text-white  font-semibold"
                      : "border border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {!scrolled
                    ? c.image_url && (
                        <Image
                          src={c.image_url}
                          alt={c.name}
                          width={35}
                          height={35}
                          className="rounded-full border-2 p-[1px] bg-gray-100 border-white object-cover"
                        />
                      )
                    : ""}
                  <h5
                    className={`text-[11px] md:text-sm text-center ${
                      scrolled ? "text-nowrap" : "text-wrap"
                    }`}
                  >
                    {c.name}
                  </h5>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </Tabs>
      </div>
    </div>
  );
}
