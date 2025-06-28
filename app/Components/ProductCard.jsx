"use client";

import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function ProductCard({ product, isWishlisted, onWishlistToggle }) {
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4">
        <div className="relative mb-4">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            width={300}
            height={300}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>

          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">${product.price}</span>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-red-50"
              onClick={() => onWishlistToggle(product.id)}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? "fill-blue-500 text-blue-500" : "text-gray-600"}`} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
