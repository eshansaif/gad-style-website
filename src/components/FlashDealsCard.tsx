import Image from "next/image";

export default function FlashDealsCard({ product }) {
  return (
    <div className="flex-shrink-0 w-52 h-60 bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="relative">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          width={192}
          height={144}
          className="w-full h-36 object-cover"
        />
        <div className="absolute top-2 left-2 bg-gradient-to-br from-cyan-400 to-blue-700 text-white text-xs font-semibold px-2 py-1 rounded">
          -{product.discount}%
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 leading-tight">{product.title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">${product.currentPrice.toFixed(2)}</span>
          <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
