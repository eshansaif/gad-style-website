"use client";

import { useState, useEffect, useMemo,use } from "react";
import { ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { noImage } from "@/app/(products)/products/[id]/layout";

interface ArrivalItem {
  id: string;
  title?: string;
  name?: string;
  image_path?: string;
  image_paths? : string [];
  retails_price: string | number;
  original_price?: string | number;
  discount?: number;
}

interface NewArrivalProps {
  newArrivalPromise: Promise<{ data?: { data?: ArrivalItem[] } }>;
}

export default function NewArrival({ newArrivalPromise }: NewArrivalProps) {
  const newArrivals = use(newArrivalPromise);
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
      discount: typeof item.discount === "number" ? item.discount : undefined,
      image: item.image_path || item.image_paths?.[0],
    }));
  }, [newArrivals]);

  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  // Auto flip timer for each slide
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * products.length);
      setFlippedIdx((prev) => (prev === randomIdx ? null : randomIdx));
    }, 3000);
    return () => clearInterval(interval);
  }, [products]);


  const handleProductClick = async () => {
    try {
      await fetch("/api/recently-viewed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });
    } catch (err) {
      console.error("Failed to save recent view:", err);
    }
  };


  return (
    <div className="w-full md:bg-gray-50 text-black py-4 sm:py-6 mt-4 sm:mt-5">
      <div className="container">
        <div className="flex justify-between mb-3">
          <h4 className="md:text-xl font-semibold text-gray-800 md:mb-4 jamjuree uppercase">
            New Arrivals
          </h4>
          <div className="items-center flex gap-1.5">
            <Link
              className="text-xs hover:scale-105 duration-300 transition ease-linear font-semibold"
              href="/new-arrivals"
            >
              View More
            </Link>
            <div className="bg-gray-200 p-2 rounded-full">
              <ArrowRight size={13}></ArrowRight>
            </div>
          </div>
        </div>

        <div className="">
          <div className="flex-1 relative ">
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full "
            >
              <CarouselContent>
                {products.map((p, idx) => (
                  <CarouselItem key={idx} className="basis-1/2 lg:basis-1/6">
                    <Link
                    onClick={handleProductClick}
                      href={`/products/${p.id}`}
                      className="bg-white rounded-lg overflow-hidden shadow-sm group md:h-80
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
                              src={
                                p.image || noImage
                              }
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

                        {p.discount && p.discount > 0 !== undefined ? (
                          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded z-10">
                            {p.discount}% OFF
                          </span>
                        ):""}
                      </div>

                      {/* Body */}
                      <div className="p-3 flex flex-col justify-between grow">
                        <h3 className="text-sm font-medium line-clamp-2 open-sans">
                          {p.title}
                        </h3>
                        <div className="flex items-end gap-2 mt-1">
                          <span className="text-base font-semibold text-gray-900">
                            ৳{p.currentPrice.toFixed(2)}
                          </span>
                          {p.originalPrice !== undefined &&
                            p.originalPrice > p.currentPrice && (
                              <span className="text-xs line-through text-gray-400">
                                ৳{p.originalPrice.toFixed(2)}
                              </span>
                            )}
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="cursor-pointer hidden lg:flex" />
              <CarouselNext className="cursor-pointer hidden lg:flex" />
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
}
