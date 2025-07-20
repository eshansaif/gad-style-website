import Image from "next/image";
import noImg from '../../public/no-image.jpg'
import { IoMdFlash } from "react-icons/io";

export default function FlashDealsCard({ product }) {
  return (
    <div className="flex-shrink-0  w-48 h-64 bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="relative flex justify-center items-center">
        <Image
          src={product?.image || noImg}
          alt={product.title}
          width={192}
          height={144}
          className="w-40 h-40 pt-3 object-cover"
        />
        <div className="absolute top-2 left-2 flashBg text-white text-xs font-semibold px-2 py-1 rounded flex items-center gap-0.5">
          <IoMdFlash size={15}></IoMdFlash>
          -{product.discount}%
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 leading-tight open-sans">{product.title}</h3>
        <div className="flex items-center gap-2 mt-auto">
          <span className="text-lg font-bold text-gray-900">${product.currentPrice.toFixed(2)}</span>
          <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
