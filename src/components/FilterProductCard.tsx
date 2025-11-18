"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, StarHalf, Check, Eye, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { noImage } from "@/app/(products)/products/[id]/layout";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews?: number;
  brand?: string;
  features?: string[];
}

interface Props {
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
}: Props) {
  const renderStars = (rating: number) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    for (let i = 0; i < full; i++)
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    if (half)
      stars.push(
        <StarHalf
          key="half"
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      );
    for (let i = 0; i < 5 - Math.ceil(rating); i++)
      stars.push(<Star key={`e-${i}`} className="w-4 h-4 text-gray-300" />);
    return stars;
  };

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  // --- List View ---
  if (viewMode === "list") {
    return (
      <div className="flex flex-col sm:flex-row border border-gray-200 rounded-lg p-4 gap-4 relative w-full">
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{discount}%
          </div>
        )}

        <div className="w-full sm:w-32 h-32 flex-shrink-0 relative mx-auto sm:mx-0">
          <Image
            src={product.image || noImage}
            alt={product.title}
            width={128}
            height={128}
            className="object-contain w-full h-full rounded"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-medium text-sm">
              {product.title}
            </h3>
            <div className="flex items-center gap-1 text-sm mt-1">
              {renderStars(product.rating)}
              {product.reviews && (
                <span className="text-gray-500">({product.reviews})</span>
              )}
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-xl font-bold text-gray-900">
                ৳{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-sm">
                  ৳{product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>
          {product.features && (
            <ul className="text-sm text-gray-700 mt-2 space-y-1">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-500" /> {f}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2 mt-4">
            <Button variant="outline" className="flex-1 sm:w-auto">
              <Eye className="w-4 h-4 mr-1" /> Quick View
            </Button>
            <Button className="flex-1 sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
              <Plus className="w-4 h-4 mr-1" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // --- Grid View ---
  return (
    <Link
      href={`/products/${product.id}`}
      className="border border-gray-200 bg-white rounded-none hover:shadow-lg transition relative w-full h-full flex flex-col overflow-hidden"
    >
      {discount > 0 && (
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          -{discount}%
        </div>
      )}

      <div className="relative flex justify-center items-center bg-gray-50 aspect-square">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          width={250}
          height={250}
          className="object-contain h-full w-full p-3"
        />
      </div>

      <div className="p-3 flex flex-col justify-between flex-grow">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
          {product.title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-base sm:text-lg font-medium text-gray-900">
            ৳{product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs sm:text-sm text-gray-500 line-through">
              ৳{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
