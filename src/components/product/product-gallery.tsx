"use client";

import { useState, memo, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Share2,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductImageZoom from "../ProductImageZoom";
import ReactPlayer from "react-player";
import { noImage } from "@/app/(products)/products/[id]/layout";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  categoryName: string;
  brandName: string;
  discountPercentage: number | null;
  onShare: () => void;
  selectedImage: number;
  setSelectedImage: React.Dispatch<React.SetStateAction<number>>;
}

export const ProductGallery = memo(function ProductGallery({
  images,
  productName,
  categoryName,
  brandName,
  discountPercentage,
  selectedImage,
  setSelectedImage,
  onShare,
}: ProductGalleryProps) {
  const [thumbnailScrollTop, setThumbnailScrollTop] = useState(0);
  const [thumbnailScrollPosition, setThumbnailScrollPosition] = useState(0);

  const isVideo = (url: string) => url?.toLowerCase().endsWith(".mp4");

  const scrollThumbnails = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      const container =
        document.getElementById("thumbnail-container") ||
        document.getElementById("thumbnail-container-mobile");

      if (container) {
        const scrollAmount = 100;

        if (direction === "up" || direction === "down") {
          const newPosition =
            direction === "up"
              ? Math.max(0, thumbnailScrollTop - scrollAmount)
              : Math.min(
                  container.scrollHeight - container.clientHeight,
                  thumbnailScrollTop + scrollAmount
                );
          container.scrollTo({ top: newPosition, behavior: "smooth" });
          setThumbnailScrollTop(newPosition);
        } else {
          const newPosition =
            direction === "left"
              ? Math.max(0, thumbnailScrollPosition - scrollAmount)
              : Math.min(
                  container.scrollWidth - container.clientWidth,
                  thumbnailScrollPosition + scrollAmount
                );
          container.scrollTo({ left: newPosition, behavior: "smooth" });
          setThumbnailScrollPosition(newPosition);
        }
      }
    },
    [thumbnailScrollTop, thumbnailScrollPosition]
  );

  const renderMainMedia = (isMobile = false) => {
  const current = images[selectedImage];
  const fallbackThumb = images[1] || noImage;

  if (isVideo(current)) {
    return (
      <div className="relative w-full h-full">
        <video
          src={current}
          poster={fallbackThumb}
          controls
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
    );
  }

  return isMobile ? (
    <Image
      src={current || noImage}
      alt="product-image"
      fill
      className="object-cover"
      priority
    />
  ) : (
    <ProductImageZoom
      src={current || noImage}
      productName={productName}
      categoryName={categoryName}
      brandName={brandName}
    />
  );
};


  return (
    <div>
      {/* ---------------------------- DESKTOP ----------------------------- */}
      <div className="hidden lg:flex gap-4 sticky top-24">
        {/* Thumbnails */}
        <div className="relative w-20 flex-shrink-0">
          {images?.length > 6 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white border-gray-200"
                onClick={() => scrollThumbnails("up")}
                disabled={thumbnailScrollTop === 0}
              >
                <ChevronUp className="h-3 w-3" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white border-gray-200"
                onClick={() => scrollThumbnails("down")}
              >
                <ChevronDown className="h-3 w-3" />
              </Button>
            </>
          )}

          <div
            id="thumbnail-container"
            className="flex flex-col gap-3 overflow-y-auto scrollbar-hide py-2 
                       h-[420px] xl:h-[480px] 2xl:h-[520px]"
          >
            {images?.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`cursor-pointer aspect-square w-20 h-20 relative overflow-hidden 
                            rounded-lg border-2 transition-all duration-200 
                            ${
                              selectedImage === index
                                ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                                : "border-gray-200 hover:border-blue-300"
                            }`}
              >
                <Image
                  src={image || noImage}
                  alt="product-image"
                  width={1000}
                  height={1000}
                  className="w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* MAIN IMAGE */}
        <div className="flex-1">
          <div
            className="relative overflow-hidden rounded-xl border bg-white 
              aspect-square sm:aspect-[4/5] md:aspect-[4/5] xl:aspect-[5/6] w-full"
          >
            {renderMainMedia()}

            {discountPercentage && discountPercentage > 0 && (
              <Badge className="absolute top-4 left-4 bg-red-600 text-white">
                -{discountPercentage}% OFF
              </Badge>
            )}

            <div className="absolute top-4 right-4 flex gap-2">
              <button onClick={onShare} className="h-10 w-10 cursor-pointer">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------- MOBILE ----------------------------- */}
      <div className="lg:hidden space-y-4">
        {/* MAIN IMAGE */}
        <div
          className="relative overflow-hidden rounded-xl border bg-white
            aspect-square sm:aspect-[4/5]"
        >
          {renderMainMedia(true)}

          {discountPercentage && discountPercentage > 0 && (
            <Badge className="absolute top-4 left-4 bg-red-600 text-white">
              -{discountPercentage}% OFF
            </Badge>
          )}

          <div className="absolute top-4 right-2 flex gap-2">
            <button onClick={onShare} className="h-10 w-10">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* THUMBNAILS MOBILE */}
        <div className="relative">
          {images.length > 4 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white border-gray-200"
                onClick={() => scrollThumbnails("left")}
                disabled={thumbnailScrollPosition === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white border-gray-200"
                onClick={() => scrollThumbnails("right")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          <div
            id="thumbnail-container-mobile"
            className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
          >
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 aspect-square w-20 h-20 relative overflow-hidden 
                            rounded-lg border-2 transition-all duration-200 
                            ${
                              selectedImage === index
                                ? "border-blue-500 ring-2 ring-blue-200"
                                : "border-gray-200 hover:border-blue-300"
                            }`}
              >
                <Image
                  src={image || noImage}
                  alt="product-image"
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});
