"use client";

import { useState, memo, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  // Heart,
  Share2,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductImageZoom from "../ProductImageZoom";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  categoryName: string;
  brandName: string;
  discountPercentage: number | null;
  // onWishlistToggle: () => void;
  onShare: () => void;
  // isInWishlist: boolean;
  selectedImage : number;
  setSelectedImage : React.Dispatch<React.SetStateAction<number>>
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

  return (
    <div>
      {/* Desktop Layout */}
      <div className="hidden lg:flex gap-4 sticky top-24">
        <div className="relative w-20 flex-shrink-0">
          {images?.length > 6 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white/90 border-gray-200 shadow-md hover:bg-white"
                onClick={() => scrollThumbnails("up")}
                disabled={thumbnailScrollTop === 0}
              >
                <ChevronUp className="h-3 w-3" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white/90 border-gray-200 shadow-md hover:bg-white"
                onClick={() => scrollThumbnails("down")}
              >
                <ChevronDown className="h-3 w-3" />
              </Button>
            </>
          )}
          <div
            id="thumbnail-container"
            className="flex flex-col gap-3 h-[500px] overflow-y-auto scrollbar-hide py-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images?.length &&
              images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`cursor-pointer aspect-square w-20 h-20 relative overflow-hidden rounded-lg border-2 transition-all duration-200 flex-shrink-0 ${
                    selectedImage === index
                      ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                      : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productName} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
          </div>
        </div>
        <div className="flex-1">
          <div className="aspect-square relative overflow-hidden rounded-xl border bg-white h-[500px]">
            <ProductImageZoom
              src={images[selectedImage] || "/placeholder.svg"}
              productName={productName}
              categoryName={categoryName}
              brandName={brandName}
            />

            {discountPercentage && discountPercentage > 0 && (
              <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg">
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

      {/* Mobile Layout */}
      <div className="lg:hidden space-y-4">
        <div className="aspect-square relative overflow-hidden rounded-xl border bg-white">
          <Image
            src={images[selectedImage] || "/placeholder.svg"}
            alt={`${productName} - Premium ${categoryName} by ${brandName}`}
            fill
            className="object-cover"
            priority
          />
          {discountPercentage && discountPercentage > 0 && (
            <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg">
              -{discountPercentage}% OFF
            </Badge>
          )}
          <div className="absolute top-4 right-2 flex gap-2">
            {/* <button
              onClick={onWishlistToggle}
              className={`h-10 w-10 transition-all ${
                isInWishlist ? "text-red-500 border-red-200" : "hover:text-red-500"
              }`}
            >
              <Heart className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`} />
            </button> */}
            <button onClick={onShare} className="h-10 w-10">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="relative">
          {images.length > 4 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 border-gray-200 shadow-md hover:bg-white"
                onClick={() => scrollThumbnails("left")}
                disabled={thumbnailScrollPosition === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 border-gray-200 shadow-md hover:bg-white"
                onClick={() => scrollThumbnails("right")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}
          <div
            id="thumbnail-container-mobile"
            className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 aspect-square w-20 h-20 relative overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                  selectedImage === index
                    ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                    : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${productName} view ${index + 1}`}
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
