"use client"

import { memo } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ProductData } from "@/types/product"

interface BrandInfoProps {
  brand: ProductData["brand"]
}

export const BrandInfo = memo(function BrandInfo({ brand }: BrandInfoProps) {
  return (
    <Card className="bg-white border border-gray-200 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-gray-900">
          <Image
            src={brand.logo || "/placeholder.svg"}
            alt={`${brand.name} brand logo`}
            width={48}
            height={48}
            className="rounded-lg border border-gray-200"
          />
          About {brand.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 leading-relaxed">{brand.description}</p>
      </CardContent>
    </Card>
  )
})
