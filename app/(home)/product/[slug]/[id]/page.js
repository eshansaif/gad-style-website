"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { ArrowLeft, Heart, Star, Gift, ChevronRight, Plus, Minus, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Sample product data with Unsplash images
const productData = {
  1: {
    id: 1,
    title: "Premium Wireless Noise Cancelling Headphones - Studio Quality Sound with 30H Battery Life",
    price: 89.99,
    originalPrice: 149.99,
    rating: 4.8,
    reviews: 1247,
    sold: 3420,
    discount: 40,
    description:
      "Experience premium audio quality with our flagship wireless headphones. Featuring advanced noise cancellation technology, premium drivers, and all-day comfort. Perfect for music lovers, professionals, and travelers.",
    features: [
      "Active Noise Cancellation (ANC) technology",
      "30-hour battery life with quick charge",
      "Premium 40mm drivers for studio-quality sound",
      "Comfortable over-ear design with memory foam",
      "Bluetooth 5.0 with multipoint connection",
      "Built-in microphone for crystal clear calls",
    ],
    specifications: {
      "Driver Size": "40mm",
      "Frequency Response": "20Hz - 20kHz",
      "Battery Life": "30 hours",
      "Charging Time": "2 hours",
      Weight: "250g",
      Connectivity: "Bluetooth 5.0, 3.5mm jack",
    },
    mainImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop",
    ],
    colors: [
      {
        name: "Midnight Black",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop",
        color: "#1a1a1a",
      },
      {
        name: "Pearl White",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&h=100&fit=crop",
        color: "#f8f8f8",
      },
      {
        name: "Rose Gold",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop",
        color: "#e8b4a0",
      },
    ],
    priceTiers: [
      { quantity: "1 Unit", price: 89.99, originalPrice: 149.99 },
      { quantity: "2 Units", price: 84.99, originalPrice: 149.99, savings: "Save $10" },
      { quantity: "3+ Units", price: 79.99, originalPrice: 149.99, savings: "Save $30" },
    ],
    coupons: [
      { amount: 15, type: "New Customer Discount" },
      { amount: 5, type: "OFF" },
      { amount: 10, type: "OFF" },
    ],
  },
}

export default function ProductDetailsPage() {
  const params = useParams()
  const router = useRouter()
 const productId = Number.parseInt(params.id)
const product = productData[productId]

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState("Midnight Black")
  const [selectedTier, setSelectedTier] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return <div>Product not found</div>
  }

  const totalCost = (product.priceTiers[selectedTier].price * quantity).toFixed(2)
  const savings = ((product.originalPrice - product.priceTiers[selectedTier].price) * quantity).toFixed(2)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Sticky Images */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="flex gap-4">
              {/* Thumbnails */}
              <div className="flex flex-col gap-2">
                {product.thumbnails.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`border-2 rounded-lg overflow-hidden transition-colors flex-shrink-0 ${
                      selectedImage === index ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={thumb || "/placeholder.svg"}
                      alt={`Product view ${index + 1}`}
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1">
                <Image
                  src={product.thumbnails[selectedImage] || "/placeholder.svg"}
                  alt={product.title}
                  width={500}
                  height={500}
                  className="w-full h-96 lg:h-[500px] object-cover rounded-lg border shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Scrollable Content */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                  <span className="font-semibold ml-1">{product.rating}</span>
                </div>
                <span className="text-blue-600 underline cursor-pointer">({product.reviews} Reviews)</span>
                <span className="text-gray-600">{product.sold} sold</span>
              </div>
            </div>

            {/* Pricing */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-red-500">
                  ${product.priceTiers[selectedTier].price.toFixed(2)}
                </span>
                <span className="text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                <Badge variant="destructive" className="bg-red-500 text-lg px-3 py-1">
                  {product.discount}% OFF
                </Badge>
              </div>

              {/* Price Tiers */}
              <div className="space-y-2">
                {product.priceTiers.map((tier, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedTier(index)}
                    className={`w-full border rounded-lg p-3 text-left transition-colors ${
                      selectedTier === index ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-lg">${tier.price.toFixed(2)}</span>
                        <span className="text-gray-500 line-through ml-2">${tier.originalPrice.toFixed(2)}</span>
                        <div className="text-sm text-gray-600">{tier.quantity}</div>
                      </div>
                      {tier.savings && (
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          {tier.savings}
                        </Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Coupons */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Available Coupons</h3>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg p-3 mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    <span className="font-bold">
                      ${product.coupons[0].amount} {product.coupons[0].type}
                    </span>
                  </div>
                  <Button variant="secondary" size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                    Claim
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Badge variant="outline" className="text-red-500 border-red-200">
                    $5 OFF
                  </Badge>
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    $10 OFF
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Color Options */}
            <div>
              <h3 className="font-semibold mb-3">Color: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`border-2 rounded-lg p-2 transition-colors ${
                      selectedColor === color.name ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={color.image || "/placeholder.svg"}
                      alt={color.name}
                      width={60}
                      height={60}
                      className="w-15 h-15 object-cover rounded mb-1"
                    />
                    <div className="text-xs text-center">{color.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Description */}
            <div>
              <h3 className="font-semibold mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications with Integrated Cart Section */}
            <div>
              <h3 className="font-semibold mb-4 text-xl">Specifications</h3>
              <div className="bg-white rounded-lg border p-6 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Side - Specifications */}
                  <div className="space-y-4">
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <div
                        key={key}
                        className={`flex justify-between py-3 ${index !== Object.entries(product.specifications).length - 1 ? "border-b border-gray-100" : ""}`}
                      >
                        <span className="font-medium text-gray-600">{key}:</span>
                        <span className="text-gray-900 font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right Side - Cart Section */}
                  <div className="lg:border-l lg:pl-6 space-y-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-600">Quantity:</span>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                          className="h-8 w-8"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(quantity + 1)}
                          className="h-8 w-8"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Total Cost */}
                    <div className="py-3 border-t border-gray-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-gray-600">
                          Total ({quantity} item{quantity !== 1 ? "s" : ""}):
                        </span>
                        <span className="text-2xl font-bold text-blue-600">${totalCost}</span>
                      </div>
                      <div className="text-sm text-green-600 text-right">You save: ${savings}</div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3 pt-2">
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 h-12 bg-transparent">
                          <Heart className="h-4 w-4 mr-2" />
                          Wishlist
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 h-12 bg-orange-500 hover:bg-orange-600">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button className="flex-1 h-12 bg-red-500 hover:bg-red-600">Buy Now</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
