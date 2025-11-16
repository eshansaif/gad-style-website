'use client'
import { noImage } from "@/app/(products)/products/[id]/layout";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface product { 
    brand_id: number;
    id: number;
    name: string,
    category_name: string,
    image_url: string | null,
    retails_price: number,
    intl_retails_price: string,
    wholesale_price: number,
    discount: number,
    intl_discount: string,
    discount_type: string,
    image_path: string | null,
    image_path1: string | null,
    image_path2: string | null,
    image_path3: string | null,
    have_variant: number,
    current_stock: number,
    status: string,
    specifications: [],
    brands: null

}

const FlippingCard = ({ item } : {item : product}) => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, Math.random() * 3000 + 3000); // Random 3–6 sec
    return () => clearInterval(interval);
  }, []);


  // console.log(item);

  return (
    <Link href={`/products/${item?.id}`} className="p-2 border bg-white rounded-md shadow-sm text-center hover:shadow transition">
      <div className="relative w-full h-32 perspective">
        <div
          className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front Side */}
          <div className="absolute w-full h-full backface-hidden">
            <Image
              src={item?.image_paths[0] || noImage}
              alt={item.name}
              width={300}
              height={300}
              className="w-full h-28 object-contain rounded"
            />
          </div>

          {/* Back Side */}
          
         {item.image_paths[1] ? ( <div className="absolute w-full h-full rotate-y-180 backface-hidden bg-white text-white flex items-center justify-center text-xs font-semibold rounded">
         
            {/* <p className="px-2">Special Offer! 🎁</p> */}

             <Image
              src={item?.image_paths[1] || noImage}
              alt={item.name}
              width={300}
              height={300}
              className="w-full h-28 object-contain rounded"
            />
          </div>): (
             <div className="absolute w-full h-full rotate-y-180 backface-hidden bg-gradient-to-br from-cyan-400 to-blue-700 text-white flex items-center justify-center text-xs font-semibold rounded">
         
            <p className="px-2">Special Offer! 🎁</p>

          </div>
          )}
        </div>
      </div>

      <div className="mt-2 text-blue-600 font-bold text-sm">
        ৳{item.retails_price}
        <span className="text-gray-400 text-xs line-through ml-1">
          ৳{item.retails_price + 100}
        </span>
      </div>
    </Link>
  );
};

export default FlippingCard;