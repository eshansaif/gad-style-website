"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Star,
  StarHalf,
  Eye,
  Plus,
  Check,
  GitCompareArrows,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import tireImage from "../../public/tire.jpg";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  colors: string[];
  brand: string;
  features?: string[];
}

interface FilterProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (productId: number) => void;
  viewMode: "grid" | "list";
}

export default function FilterProductCard({
  product,
  isWishlisted,
  onWishlistToggle,
  viewMode,
}: FilterProductCardProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <StarHalf
          key="half"
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      );
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    return stars;
  };

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  if (viewMode === "list") {
    return (
      <div className="flex items-center border border-gray-200 rounded-lg p-4 gap-4 relative">
        {discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
            -{discountPercentage}%
          </div>
        )}
        <div className="w-32 h-32 flex-shrink-0 relative">
          <Image
            // src='/tire.jpg'
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            width={128}
            height={128}
            className="object-contain w-full h-full rounded-sm"
          />
        </div>
        <div className="flex-1 grid gap-2">
          <h3 className="font-medium text-base poppins">{product.title}</h3>
          <div className="flex items-center gap-1 text-sm">
            {renderStars(product.rating)}
            <span className="text-gray-500">({product.reviews})</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {product.features && product.features.length > 0 && (
            <ul className="text-sm text-gray-700 space-y-1">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-2 items-end">
          <Button
            variant="outline"
            className="w-36 bg-transparent cursor-pointer"
          >
            <Eye className="w-4 h-4 mr-2" />
            Quick View
          </Button>
          <Button className="w-36 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          {/* <div className="flex gap-4 mt-2 text-sm text-gray-600">
            <button
              className="flex items-center gap-1 hover:text-gray-900"
              onClick={() => onWishlistToggle(product.id)}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
              Add to wishlist
            </button>
            <button className="flex items-center gap-1 hover:text-gray-900">
              <GitCompareArrows className="w-4 h-4" />
              Add to compare
            </button>
          </div> */}
        </div>
      </div>
    );
  }

  // Grid View (existing logic, with fixes)
  return (
    <Link
      href={`/products/${product.id}`}
      className="flex-shrink-0 xl:w-[15.5rem] lg:w-52 md:w-48 w-40 border bg-white border-b border-r border-gray-200 hover:shadow-2xl transition ease-in-out duration-300 cursor-pointer overflow-hidden relative"
    >
      {discountPercentage > 0 && (
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          -{discountPercentage}%
        </div>
      )}
      {/* Wishlist Icon */}
      {/* <div className="absolute top-2 right-2 z-10">
        <Button
          variant="ghost"
          size="icon"
          className="w-7 h-7 cursor-pointer bg-white/90 backdrop-blur-sm hover:bg-white border rounded-full shadow flex justify-center items-center"
          onClick={(e) => {
            e.preventDefault() // Prevent navigation when clicking wishlist
            onWishlistToggle(product.id)
          }}
        >
          <Heart
            className={`w-4 h-4 transition-all duration-300 ${
              isWishlisted
                ? "fill-blue-500 text-blue-500 scale-110"
                : "text-gray-900 hover:text-blue-500 hover:scale-110"
            }`}
          />
        </Button>
      </div> */}
      {/* Product Image */}
      <div className="relative flex justify-center items-center">
        <Image
            src={product.image || "/placeholder.svg"}
          // src='/tire.jpg'
          alt={product.title}
          width={192}
          height={144}
          className="h-56 w-64 object-cover rounded-t-xs"
        />
      </div>
      {/* Product Details */}
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 leading-tight">
          {product.title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="md:text-lg text-sm font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="md:text-sm text-xs text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
