"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { useCartActions } from "@/hooks/useCartActions"
import { loadCartFromStorage } from "@/store/slices/cartSlice"
import { formatPrice } from "@/lib/utils"
import { X, Plus, Minus, ShoppingCart, ArrowRight, Star, Clock, Apple } from "lucide-react"

// Mock recommended products
const recommendedProducts = [
  {
    id: "rec-1",
    name: "Classic Sweater",
    price: 6900,
    originalPrice: 8900,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.5,
    category: "Fashion",
    stock: 25,
    description: "Comfortable classic sweater",
  },
  {
    id: "rec-2",
    name: "Flowers Dresses",
    price: 9000,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.7,
    category: "Fashion",
    stock: 15,
    description: "Beautiful floral dress",
  },
  {
    id: "rec-3",
    name: "Young Flowers",
    price: 6900,
    originalPrice: 7800,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.3,
    category: "Fashion",
    stock: 30,
    description: "Trendy floral pattern",
    badge: "LIMITED",
  },
  {
    id: "rec-4",
    name: "Yellow Puffy",
    price: 9900,
    originalPrice: 10900,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.6,
    category: "Fashion",
    stock: 20,
    description: "Stylish puffy jacket",
  },
  {
    id: "rec-5",
    name: "Sweatshirt Slogan",
    price: 9000,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.4,
    category: "Fashion",
    stock: 35,
    description: "Trendy slogan sweatshirt",
  },
]

// Mock customer reviews
const customerReviews = [
  {
    id: 1,
    name: "Steve Alia",
    rating: 5,
    comment: "By far the most comfortable clothes label I've ever worn. Perfect for long travels.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Eric Rowen",
    rating: 5,
    comment: "The colors exactly what I was looking for! I would definitely order again.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Ardell",
    rating: 5,
    comment: "This was my first order and I was super pleased. Quick service at a good price.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export default function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartTotal = useAppSelector((state) => state.cart.total)
  const cartItemCount = useAppSelector((state) => state.cart.itemCount)

  const { handleUpdateQuantity, handleRemoveFromCart, handleIncrementQuantity, handleDecrementQuantity } =
    useCartActions()

  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [mounted, setMounted] = useState(false)

  // Shipping calculation
  const shippingThreshold = 4900 // $49.00 in cents
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 1900 // $19.00
  const remainingForFreeShipping = Math.max(0, shippingThreshold - cartTotal)

  // Mock coupon data
  const availableCoupons = [
    { code: "GIFT", discount: 1000, description: "$10.00 Discount", expiry: "Never expire" },
    { code: "NS30", discount: 0.3, description: "30% Discount", expiry: "Valid until 03/31/2030", isPercentage: true },
  ]

  useEffect(() => {
    setMounted(true)
    dispatch(loadCartFromStorage())
  }, [dispatch])

  const handleApplyCoupon = () => {
    const coupon = availableCoupons.find((c) => c.code.toLowerCase() === couponCode.toLowerCase())
    if (coupon) {
      setAppliedCoupon(coupon)
      setCouponCode("")
    }
  }

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0
    if (appliedCoupon.isPercentage) {
      return Math.round(cartTotal * appliedCoupon.discount)
    }
    return appliedCoupon.discount
  }

  const discount = calculateDiscount()
  const finalTotal = cartTotal + shippingCost - discount

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-8">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
              01
            </div>
            <div className="ml-3">
              <div className="font-bold text-black">SHOPPING CART</div>
              <div className="text-sm text-gray-500">Manage Your Items List</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center font-bold text-sm">
              02
            </div>
            <div className="ml-3">
              <div className="font-bold text-gray-400">CHECKOUT DETAILS</div>
              <div className="text-sm text-gray-400">Checkout Your Items List</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center font-bold text-sm">
              03
            </div>
            <div className="ml-3">
              <div className="font-bold text-gray-400">ORDER COMPLETE</div>
              <div className="text-sm text-gray-400">Review And Submit Your Order</div>
            </div>
          </div>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingCart className="h-24 w-24 mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some products to get started</p>
          <Link href="/products">
            <Button size="lg">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Urgency Banner */}
          {remainingForFreeShipping > 0 && (
            <div className="bg-orange-100 border border-orange-200 rounded-lg p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-600" />
                <span className="text-orange-800 font-medium">
                  🔥 Hurry up! these product are limited, checkout within
                </span>
              </div>
              <Badge variant="destructive" className="bg-red-500">
                5m:27s
              </Badge>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border">
                {/* Cart Header */}
                <div className="grid grid-cols-12 gap-4 p-4 border-b bg-gray-50 font-semibold text-sm">
                  <div className="col-span-6">PRODUCT</div>
                  <div className="col-span-2 text-center">PRICE</div>
                  <div className="col-span-2 text-center">QUANTITY</div>
                  <div className="col-span-2 text-center">SUBTOTAL</div>
                </div>

                {/* Cart Items */}
                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4 p-4 items-center">
                      {/* Remove Button */}
                      <div className="col-span-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-gray-400 hover:text-red-500"
                          onClick={() => handleRemoveFromCart(item.productId)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Product Info */}
                      <div className="col-span-5 flex items-center gap-3">
                        <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                          <p className="text-sm text-gray-500">Color: Yellow, Size: M</p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center">
                        <span className="font-semibold">{formatPrice(item.price)}</span>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-2 flex items-center justify-center">
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleDecrementQuantity(item.productId)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleIncrementQuantity(item.productId)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Subtotal */}
                      <div className="col-span-2 text-center">
                        <span className="font-semibold text-red-600">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free Shipping Progress */}
                {remainingForFreeShipping > 0 && (
                  <div className="p-4 border-t bg-red-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        Spend {formatPrice(remainingForFreeShipping)} more to reach FREE SHIPPING!
                      </span>
                      <Link href="/products" className="text-sm text-blue-600 hover:underline">
                        Continue Shopping
                      </Link>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (cartTotal / shippingThreshold) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {Math.round((cartTotal / shippingThreshold) * 100)}% complete
                    </div>
                  </div>
                )}
              </div>

              {/* Customer Reviews */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Reviews From Customers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {customerReviews.map((review) => (
                      <div key={review.id} className="space-y-3">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">{review.comment}</p>
                        <div className="flex items-center gap-2">
                          <Image
                            src={review.avatar || "/placeholder.svg"}
                            alt={review.name}
                            width={24}
                            height={24}
                            className="rounded-full"
                          />
                          <span className="text-sm font-medium">{review.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cart Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>CART TOTALS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatPrice(cartTotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <div className="text-right">
                      <div className="font-semibold">{shippingCost === 0 ? "FREE" : formatPrice(shippingCost)}</div>
                      <div className="text-xs text-gray-500">Shipping to Address, ddd, Bagerhat, 3400, Bangladesh.</div>
                      <button className="text-xs text-blue-600 hover:underline">Change address</button>
                    </div>
                  </div>

                  <Separator />

                  {/* Coupon Section */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm">🏷️ Have a coupon code?</span>
                      <button className="text-sm text-blue-600 hover:underline">Close</button>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <Input
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleApplyCoupon} className="bg-red-500 hover:bg-red-600">
                        APPLY
                      </Button>
                    </div>

                    {/* Available Coupons */}
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Available Coupon</div>
                      <div className="flex gap-4">
                        {availableCoupons.map((coupon) => (
                          <div key={coupon.code} className="border rounded-lg p-3 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <input
                                type="radio"
                                name="coupon"
                                checked={appliedCoupon?.code === coupon.code}
                                onChange={() => setAppliedCoupon(coupon)}
                              />
                              <span className="font-bold text-sm">{coupon.description}</span>
                            </div>
                            <div className="text-xs text-gray-500 mb-1">{coupon.code}</div>
                            <div className="text-xs text-gray-400">{coupon.expiry}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({appliedCoupon.code})</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-red-600">{formatPrice(finalTotal)}</span>
                  </div>

                  <Link href="/checkout">
                    <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-3">PROCEED TO CHECKOUT</Button>
                  </Link>

                  {/* Payment Icons */}
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div className="w-8 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs">P</span>
                    </div>
                    <div className="w-8 h-6 bg-red-500 rounded"></div>
                    <div className="w-8 h-6 bg-orange-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs">a</span>
                    </div>
                    <Apple className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* You may be interested in */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-center mb-8">You may be interested in...</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {recommendedProducts.map((product) => (
                <div key={product.id} className="relative group">
                  <div className="aspect-square relative overflow-hidden rounded-lg border bg-gray-50">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {product.badge && (
                        <Badge variant="secondary" className="text-xs bg-green-500 text-white">
                          {product.badge}
                        </Badge>
                      )}
                      {product.originalPrice && (
                        <Badge variant="destructive" className="text-xs">
                          -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </Badge>
                      )}
                    </div>

                    {/* Wishlist Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 w-8 h-8 bg-white/90 hover:bg-white border rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </Button>
                  </div>

                  <div className="mt-3 space-y-1">
                    <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
