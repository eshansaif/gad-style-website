import Image from "next/image";
import noImg from '../../public/no-image.jpg';
import { IoMdFlash } from "react-icons/io";
import React, { useEffect, useState } from "react";
import getDiscount from "@/utils/getDiscount";
import Link from "next/link";
import { noImage } from "@/app/(products)/products/[id]/layout";

export type productType = {
  id: number;
  name: string;
  image_path: string;
  retails_price: number;
  pivot: {
    discount: number;
    discount_type: string;
  };
};

type productProps = {
  product : productType
}


export default function FlashDealsCard({ product } : productProps) {
  const [flipped, setFlipped] = useState(false);

  // Random flip every 3–6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped(prev => !prev);
    }, Math.random() * 5000 + 5000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <Link href={`products/${product.id}`}>
      <div className="flex-shrink-0 md:w-48 md:h-64 w-44 h-64 bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="relative flex justify-center items-center perspective w-full h-40">
          <div
            className={`relative md:w-40 md:h-40 w-36 h-36 transition-transform duration-700 transform-style-preserve-3d ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            {/* Front side */}
            <div className="absolute w-full h-full backface-hidden">
              <Image
                src={product?.image_path || noImage}
                alt={product.name}
                width={192}
                height={144}
                className="md:w-40 md:h-40 w-36 h-36 object-cover pt-3 rounded"
              />
            </div>

            {/* Back side */}
            <div className="absolute w-full h-full rotate-y-180 backface-hidden bg-gradient-to-br from-blue-700 to-cyan-400 text-white flex items-center justify-center text-sm font-semibold rounded">
              {/* You can replace this with another image or content */}
              <p>Surprise Deal 🎁</p>
            </div>
          </div>

          <div className="absolute top-2 left-2 flashBg text-white text-xs font-semibold px-2 py-1 rounded flex items-center gap-0.5 z-10">
            <IoMdFlash size={15} />-{product?.pivot?.discount}{" "}
            {product?.pivot?.discount_type === "amount" ? "৳" : "%"}
          </div>
        </div>

        <div className="p-3">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 leading-tight open-sans">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-lg font-bold text-gray-900">
              ৳
              {getDiscount(
                product?.pivot?.discount_type,
                product?.retails_price,
                product?.pivot?.discount
              )}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ৳{product.retails_price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
