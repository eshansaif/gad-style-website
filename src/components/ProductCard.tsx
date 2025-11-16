"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { noImage } from "@/app/(products)/products/[id]/layout";

type Product = {
  id : number,
  name : string,
  image_path : string,
  retails_price : number,
  discount : number,
  discount_type : string
}

type ProductProps = {
  product : Product;
  isWishlisted : boolean;
  onWishlistToggle : (id : number) => void;
};

export default function ProductCard({
  product,
  isWishlisted,
  onWishlistToggle,
} : ProductProps) {
  // const discountPercentage = Math.round(
  //   ((product.originalPrice - product.price) / product.originalPrice) * 100
  // );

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
    <div>
      <div className="flex-shrink-0 xl:w-52 lg:w-48 md:w-44 w-40 bg-white rounded-md shadow-sm border border-gray-100 hover:scale-105 transition ease-in-out duration-300 cursor-pointer overflow-hidden relative">
        {/* Wishlist Icon */}
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7 cursor-pointer bg-white/90 backdrop-blur-sm hover:bg-white border rounded-full shadow flex justify-center items-center"
            onClick={() => onWishlistToggle(product.id)}
          >
            <Heart
              className={`w-4 h-4 transition-all duration-300 ${
                isWishlisted
                  ? "fill-blue-500 text-blue-500 scale-110"
                  : "text-gray-900 hover:text-blue-500 hover:scale-110"
              }`}
            />
          </Button>
        </div>

        {/* Product Image */}
        <Link onClick={handleProductClick} href={`/products/${product.id}`} className="relative flex justify-center items-center xl:pt-4 pt-0">
          <Image
            src={product.image_path || noImage}
            alt={product?.name}
            width={192}
            height={144}
            className="h-40 w-44 object-cover rounded-t-sm"
          />
          {/* {discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            -{discountPercentage}%
          </div>
        )} */}
        </Link>

        {/* Product Details */}
        <Link onClick={handleProductClick} href={`/products/${product.id}`} >
        <div className="p-3">
          <h3 className="text-sm truncate open-sans font-medium text-gray-900 mb-2 line-clamp-2 leading-tight">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            {product?.discount ? (
              <>
                <span className="md:text-lg text-sm font-bold text-gray-900">
                  ৳
                  {product.discount_type === "Fixed"
                    ? (product.retails_price - product.discount).toFixed(2)
                    : product.retails_price -
                      (product.retails_price * product.discount) / 100}
                </span>

                <span className="md:text-sm text-xs text-gray-500 line-through">
                  ৳{product.retails_price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="md:text-lg text-sm font-bold text-gray-900">
                
                {formatPrice(product.retails_price)}
              </span>
            )}
           
          </div>
        </div>
        </Link>
      </div>
    </div>
  );
}
