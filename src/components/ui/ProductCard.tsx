"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import { addToCart } from "@/src/store/slices/cartSlice"
import { formatPrice } from "@/src/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { Product } from "@/src/types"
import { useAppDispatch, useAppSelector } from "@/src/store/hooks"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)

  const isInCart = cartItems.some((item) => item.productId === product.id)

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: `cart-${product.id}`,
        productId: product.id,
        name: product.name,
        price: product.retails_price,
        image: product.image,
      }),
    )
  }

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image_path || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.current_stock < 10 && (
          <Badge variant="destructive" className="absolute top-2 right-2">
            Low Stock
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <Link href={`/products/${product.id}`} className="block hover:text-primary transition-colors">
            <h3 className="font-semibold text-lg line-clamp-2">{product.name}</h3>
          </Link>

          <p className="text-sm text-muted-foreground line-clamp-2">{product.brand}</p>

          {/* <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-1">({product.rating})</span>
          </div> */}

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">{formatPrice(product.retails_price)}</span>
            <Badge variant="secondary">{product.category}</Badge>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} disabled={product.current_stock === 0 || isInCart} className="w-full" size="lg">
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.stock === 0 ? "Out of Stock" : isInCart ? "Added to Cart" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
