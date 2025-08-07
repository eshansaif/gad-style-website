"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, X, Trash2, Share2, Eye, Search } from 'lucide-react'

import { formatPrice } from "@/lib/utils"
import ProductCard from "@/components/ProductCard"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { clearWishlist, loadWishlistFromStorage, removeFromWishlist } from "@/store/slices/wishlistSlice"
import { useCartActions } from "@/hooks/useCartActions"
import { Product, WishlistItem } from "@/types/product"

// Mock recommended products
const recommendedProducts: Product[] = [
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
  const [searchTerm, setSearchTerm] = useState<string>("")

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
    if (selectedItems.length === filteredWishlistItems.length && filteredWishlistItems.length > 0) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredWishlistItems.map((item) => item.productId))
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
            originalPrice: item.originalPrice,
          },
          1,
        )
      }
    })
    setSelectedItems([])
  }

  const handleRemoveSelected = () => {
    selectedItems.forEach((productId) => {
      dispatch(removeFromWishlist(productId))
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
      alert("Wishlist link copied to clipboard!")
    }
  }

  const filteredWishlistItems = wishlistItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3 poppins text-gray-800">
            <Heart className="h-8 w-8" />
            My Wishlist ({wishlistCount})
          </h1>
          
        </div>
        {wishlistCount > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
              Share Wishlist
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 border border-red-300 rounded-md text-red-600 hover:bg-red-50 transition-colors"
              onClick={handleClearWishlist}
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </button>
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
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition-colors text-lg">
              <ShoppingCart className="h-5 w-5" />
              Start Shopping
            </button>
          </Link>
        </div>
      ) : (
        <>
          {/* Search and Bulk Actions */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative w-full md:w-1/3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search wishlist items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Bulk Actions */}
              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === filteredWishlistItems.length && filteredWishlistItems.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span>
                    Select All ({selectedItems.length}/{filteredWishlistItems.length})
                  </span>
                </label>

                {selectedItems.length > 0 && (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleAddSelectedToCart}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transition-colors text-sm"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart ({selectedItems.length})
                    </button>
                    <button
                      className="flex items-center gap-2 px-4 py-2 border border-red-300 rounded-md text-red-600 hover:bg-red-50 transition-colors text-sm"
                      onClick={handleRemoveSelected}
                    >
                      <X className="h-4 w-4" />
                      Remove ({selectedItems.length})
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Wishlist Items */}
          {filteredWishlistItems.length === 0 && searchTerm !== "" ? (
            <div className="text-center py-16 text-gray-600">
              <p className="text-xl font-semibold">No items found matching "{searchTerm}" in your wishlist.</p>
              <p className="mt-2">Try a different search term or browse your full wishlist.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {filteredWishlistItems.map((item) => (
                <div
                  key={item.productId}
                  className="relative bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300"
                >
                  {/* Selection Checkbox */}
                  <div className="absolute top-3 left-3 z-10">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.productId)}
                      onChange={() => handleSelectItem(item.productId)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 bg-white/90 backdrop-blur-sm"
                    />
                  </div>
                  {/* Remove from Wishlist */}
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      className="w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200 rounded-full shadow-md transition-colors cursor-pointer"
                      onClick={() =>
                        handleToggleWishlist({
                          id: item.productId,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                        })
                      }
                      aria-label="Remove from wishlist"
                    >
                      <X className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                  {/* Product Image */}
                  <Link href={`/products/${item.productId}`} className="block w-full h-44 relative overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg?height=300&width=300&text=Product"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Discount Badge */}
                    {item.originalPrice && item.originalPrice > item.price && (
                      <span className="absolute top-3 left-12 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                      </span>
                    )}
                    {/* Quick Actions Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <Link href={`/products/${item.productId}`}>
                          <button className="flex items-center px-4 py-2 bg-white/90 text-gray-800 rounded-full shadow-md hover:bg-white transition-colors text-sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </button>
                        </Link>
                        {!isInCart(item.productId) && (
                          <button
                            onClick={(e) => {
                              e.preventDefault(); // Prevent navigating to product page
                              handleAddToCart(
                                {
                                  id: item.productId,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                  originalPrice: item.originalPrice,
                                },
                                1,
                              )
                            }}
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors text-sm"
                          >
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </Link>
                  {/* Product Details */}
                  <div className="p-4">
                    <div className="space-y-2">
                      <Link href={`/products/${item.productId}`} className="block hover:text-blue-600 transition-colors">
                        <h3 className="font-semibold text-sm line-clamp-2">{item.name}</h3>
                      </Link>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-blue-600">{formatPrice(item.price)}</span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="text-sm text-gray-500 line-through">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">
                        Added {new Date(item.addedAt).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2 pt-2">
                        {isInCart(item.productId) ? (
                          <span className="flex-1 text-center bg-green-100 text-green-700 text-sm font-medium px-2.5 py-1.5 rounded-md">
                            In Cart
                          </span>
                        ) : (
                          <button
                            onClick={() =>
                              handleAddToCart(
                                {
                                  id: item.productId,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                  originalPrice: item.originalPrice,
                                },
                                1,
                              )
                            }
                            className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transition-colors text-sm"
                          >
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recommended Products */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistItems.some((item) => item.productId === product.id)}
                  onWishlistToggle={(id) => {
                    const productToToggle = recommendedProducts.find((p) => p.id === id)
                    if (productToToggle) {
                      handleToggleWishlist({
                        id: productToToggle.id,
                        name: productToToggle.name,
                        price: productToToggle.price,
                        image: productToToggle.image,
                      })
                    }
                  }}
                  onAddToCart={handleAddToCart}
                  isInCart={isInCart}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
