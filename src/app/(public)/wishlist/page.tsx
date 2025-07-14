"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
// import { ProductCard } from "@/src/components/ui/ProductCard"
// import { useAppSelector, useAppDispatch } from "@/src/store/hooks"
// import { loadWishlistFromStorage, clearWishlist } from "@/src/store/slices/wishlistSlice"
import { formatPrice } from "@/lib/utils"
import { Heart, ShoppingCart, X, Trash2, Share2, Eye } from "lucide-react"
// import { loadWishlistFromStorage } from "@/src/store/slices/wishListSlice"
import ProductCard from "@/components/ProductCard"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { clearWishlist, loadWishlistFromStorage } from "@/store/slices/wishlistSlice"
import { useCartActions } from "@/hooks/useCartActions"

// Mock recommended products
const recommendedProducts = [
  {
    id: "rec-1",
    name: "Wireless Headphones",
    price: 7999,
    originalPrice: 9999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.5,
    category: "Electronics",
    stock: 25,
    description: "Premium wireless headphones",
  },
  {
    id: "rec-2",
    name: "Smart Watch",
    price: 12999,
    originalPrice: 15999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.7,
    category: "Electronics",
    stock: 15,
    description: "Advanced fitness tracking",
  },
  {
    id: "rec-3",
    name: "Bluetooth Speaker",
    price: 4999,
    originalPrice: 6999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.3,
    category: "Electronics",
    stock: 30,
    description: "Portable bluetooth speaker",
  },
  {
    id: "rec-4",
    name: "Phone Case",
    price: 1999,
    originalPrice: 2999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.2,
    category: "Accessories",
    stock: 50,
    description: "Protective phone case",
  },
]

export default function WishlistPage() {
  const dispatch = useAppDispatch()
  const wishlistItems = useAppSelector((state) => state.wishlist.items)
  const wishlistCount = useAppSelector((state) => state.wishlist.itemCount)

  const { handleAddToCart, handleToggleWishlist, isInCart } = useCartActions()

  const [mounted, setMounted] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  useEffect(() => {
    setMounted(true)
    dispatch(loadWishlistFromStorage())
  }, [dispatch])

  const handleSelectItem = (productId: string) => {
    setSelectedItems((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId)
      } else {
        return [...prev, productId]
      }
    })
  }

  const handleSelectAll = () => {
    if (selectedItems.length === wishlistItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(wishlistItems.map((item) => item.productId))
    }
  }

  const handleAddSelectedToCart = () => {
    selectedItems.forEach((productId) => {
      const item = wishlistItems.find((w) => w.productId === productId)
      if (item) {
        handleAddToCart(
          {
            id: item.productId,
            name: item.name,
            price: item.price,
            image: item.image,
            retails_price: item.price,
            image_path: item.image,
          },
          1,
        )
      }
    })
    setSelectedItems([])
  }

  const handleRemoveSelected = () => {
    selectedItems.forEach((productId) => {
      const item = wishlistItems.find((w) => w.productId === productId)
      if (item) {
        handleToggleWishlist({
          id: item.productId,
          name: item.name,
          price: item.price,
          image: item.image,
        })
      }
    })
    setSelectedItems([])
  }

  const handleClearWishlist = () => {
    dispatch(clearWishlist())
    setSelectedItems([])
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Wishlist",
          text: `Check out my wishlist with ${wishlistCount} amazing products!`,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Heart className="h-8 w-8 text-red-500 fill-current" />
            My Wishlist
          </h1>
          <p className="text-gray-600 mt-2">
            {wishlistCount > 0 ? `${wishlistCount} items in your wishlist` : "Your wishlist is empty"}
          </p>
        </div>

        {wishlistCount > 0 && (
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleShare} className="flex items-center gap-2 bg-transparent">
              <Share2 className="h-4 w-4" />
              Share Wishlist
            </Button>
            <Button
              variant="outline"
              onClick={handleClearWishlist}
              className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </Button>
          </div>
        )}
      </div>

      {wishlistCount === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <Heart className="h-12 w-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-6">Save your favorite items to your wishlist</p>
          <Link href="/products">
            <Button size="lg" className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Bulk Actions */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === wishlistItems.length && wishlistItems.length > 0}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="text-sm font-medium">
                      Select All ({selectedItems.length}/{wishlistItems.length})
                    </span>
                  </label>
                </div>

                {selectedItems.length > 0 && (
                  <div className="flex items-center gap-3">
                    <Button onClick={handleAddSelectedToCart} className="flex items-center gap-2" size="sm">
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart ({selectedItems.length})
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleRemoveSelected}
                      className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                      size="sm"
                    >
                      <X className="h-4 w-4" />
                      Remove ({selectedItems.length})
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Wishlist Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {wishlistItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  {/* Selection Checkbox */}
                  <div className="absolute top-3 left-3 z-10">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.productId)}
                      onChange={() => handleSelectItem(item.productId)}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary bg-white/90 backdrop-blur-sm"
                    />
                  </div>

                  {/* Remove from Wishlist */}
                  <div className="absolute top-3 right-3 z-10">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 bg-white/90 backdrop-blur-sm hover:bg-white border rounded-full shadow"
                      onClick={() =>
                        handleToggleWishlist({
                          id: item.productId,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                        })
                      }
                    >
                      <X className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>

                  {/* Product Image */}
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Discount Badge */}
                    {item.originalPrice && item.originalPrice > item.price && (
                      <Badge className="absolute top-3 left-12 bg-red-500 hover:bg-red-600">
                        -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                      </Badge>
                    )}

                    {/* Quick Actions Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <Link href={`/products/${item.productId}`}>
                          <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </Link>
                        {!isInCart(item.productId) && (
                          <Button
                            size="sm"
                            onClick={() =>
                              handleAddToCart(
                                {
                                  id: item.productId,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                  retails_price: item.price,
                                  image_path: item.image,
                                },
                                1,
                              )
                            }
                            className="bg-primary/90 hover:bg-primary"
                          >
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Add
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-2">
                    <Link href={`/products/${item.productId}`} className="block hover:text-primary transition-colors">
                      <h3 className="font-semibold line-clamp-2">{item.name}</h3>
                    </Link>

                    {item.category && (
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                    )}

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">{formatPrice(item.price)}</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Added {new Date(item.addedAt).toLocaleDateString()}
                    </div>

                    <div className="flex gap-2 pt-2">
                      {isInCart(item.productId) ? (
                        <Badge variant="secondary" className="flex-1 justify-center">
                          In Cart
                        </Badge>
                      ) : (
                        <Button
                          onClick={() =>
                            handleAddToCart(
                              {
                                id: item.productId,
                                name: item.name,
                                price: item.price,
                                image: item.image,
                                retails_price: item.price,
                                image_path: item.image,
                              },
                              1,
                            )
                          }
                          className="flex-1"
                          size="sm"
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recommended Products */}
          <div>
            <h2 className="text-2xl font-bold mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product) => (
                <ProductCard  key={product.id} product={product} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
