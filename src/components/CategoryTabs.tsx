"use client";

import { useEffect, useState } from "react";
import { getFeaturedCategories } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { noImage } from "@/app/(products)/products/[id]/layout";

type Category = {
  id: number;
  name: string;
  description: string | null;
  image_url: string;
  banner: string;
  is_featured: number;
  user_id: number;
};

type CategoryProps = {
  activeCategoryId: number;
  setActiveCategoryId: (id: number) => void;
  tabsRef: React.RefObject<HTMLDivElement | null>;
};

export default function CategoryTabs({
  activeCategoryId,
  setActiveCategoryId,
  tabsRef,
}: CategoryProps) {
  const [scrolled, setScrolled] = useState(false);

  const { data: featuredCategories } = useQuery({
    queryKey: ["featured_categories"],
    queryFn: async () => getFeaturedCategories(),
  });

  /** Handle sticky scroll */
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;

    const originalTop = el.getBoundingClientRect().top + window.scrollY;

    const handleScroll = () => {
      setScrolled(window.scrollY > originalTop - 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={tabsRef}
      className={`transition-all duration-300 z-10 
      ${scrolled ? "sticky top-12 lg:top-20 bg-white w-full shadow-md" : "container mt-5"}
      `}
    >
      <div className="p-3 pt-4">
        {/* Horizontal Tabs Wrapper */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar w-full">
          
          {/* For You Tab */}
          <button
            onClick={() => setActiveCategoryId(0)}
            className={`flex items-center cursor-pointer gap-2 shrink-0 px-4 py-1 rounded-full border text-sm transition-all
              ${
                activeCategoryId === 0
                  ? "bg-gradient-to-r from-gray-800/90 to-blue-600 text-white font-semibold"
                  : "border-gray-200 bg-gray-50 hover:bg-gray-100"
              }
            `}
          >
            {!scrolled && (
              <Image
                src="/9.png"
                width={36}
                height={36}
                alt="for-you"
                className="rounded-full border-2 bg-gray-100 border-white object-cover"
              />
            )}

            <span className="whitespace-nowrap text-[12px] md:text-[14px]">
              For You
            </span>
          </button>

          {/* Dynamic Category Tabs */}
          {featuredCategories?.data?.map((c: Category) => (
            <button
              key={c.id}
              onClick={() => setActiveCategoryId(c.id)}
              className={`flex cursor-pointer items-center gap-2 shrink-0 px-4 py-1 rounded-full border text-sm transition-all
                ${
                  activeCategoryId === c.id
                    ? "bg-gradient-to-r from-gray-800/90 to-blue-600 text-white font-semibold"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                }
              `}
            >
              {!scrolled && c.image_url && (
                <Image
                  src={c.image_url || noImage}
                  width={36}
                  height={36}
                  alt={c.name}
                  className="rounded-full border-2 bg-gray-100 border-white object-cover"
                />
              )}

              <span
                className={`text-[12px] md:text-[14px] ${
                  scrolled ? "whitespace-nowrap" : ""
                }`}
              >
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
