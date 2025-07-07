"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { QuantitySelector } from "@/src/components/ui/QuantitySelector"
import { Breadcrumb } from "@/src/components/ui/Breadcrumb"
import { useAppDispatch, useAppSelector } from "@/src/store/hooks"
import { addToCart } from "@/src/store/slices/cartSlice"
import { formatPrice } from "@/src/lib/utils"
import {
  Heart,
  Share2,
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Zap,
  Headphones,
  Battery,
  Bluetooth,
} from "lucide-react"
import { useParams } from "next/navigation"
import { useGetProductDetailsQuery } from "@/src/store/services/productsApi"

// Mock product data based on the provided data
const productData = {
  brand_id: 1681,
  id: 70498,
  name: "Realme Buds Air 7 TWS Earbuds",
  category_name: "EarBuds",
  retails_price: 4650,
  image_path: "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
  have_variant: "0",
  current_stock: 99,
  status: "In stock",
  specifications: [
    { name: "Driver Size", value: "12.4mm Dynamic Driver" },
    { name: "Frequency Response", value: "20Hz - 20kHz" },
    { name: "Battery Life", value: "Up to 30 hours with case" },
    { name: "Charging Time", value: "10 minutes for 3 hours playback" },
    { name: "Connectivity", value: "Bluetooth 5.3" },
    { name: "Water Resistance", value: "IPX5" },
    { name: "Active Noise Cancellation", value: "Yes, up to 50dB" },
    { name: "Weight", value: "4.1g per earbud" },
  ],
  brands: {
    id: 1681,
    name: "Realme",
    description:
      "Realme is a technology brand that specializes in providing high-quality smartphones and AIoT products.",
    image_path: "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750090920.png",
    is_topbrand: 0,
    user_id: 188,
    created_at: "2025-02-07T17:42:43.000000Z",
    updated_at: "2025-06-16T16:22:00.000000Z",
  },
  description:
    "Experience premium audio with the Realme Buds Air 7 TWS Earbuds. Featuring advanced Active Noise Cancellation, superior sound quality, and all-day battery life, these earbuds are perfect for music lovers and professionals alike.",
  features: [
    "50dB Active Noise Cancellation",
    "30-hour total battery life",
    "Fast charging: 10 min = 3 hours",
    "IPX5 water resistance",
    "Bluetooth 5.3 connectivity",
    "Touch controls",
    "Voice assistant support",
    "Premium build quality",
  ],
  images: [
    "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
  ],
  rating: 4.5,
  reviewCount: 1247,
  originalPrice: 5999,
  discount: 22,
}

export default function ProductDetailsPage() {
  const  params = useParams();
  // console.log(params.id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)

  const isInCart = cartItems.some((item) => item.productId === productData.id.toString())
  const cartItem = cartItems.find((item) => item.productId === productData.id.toString())

  const {data: productDetails, isLoading, error} = useGetProductDetailsQuery(params.id);

  console.log(productDetails)


  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: `cart-${productData.id}`,
        productId: productData.id.toString(),
        name: productData.name,
        price: productData.retails_price,
        image: productData.image_path,
        quantity: quantity,
      }),
    )
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: productData.name,
          text: productData.description,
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

  const breadcrumbItems = [
    { label: "Products", href: "/products" },
    { label: productData.category_name, href: `/products?category=${productData.category_name}` },
    { label: productData.name },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square relative overflow-hidden rounded-lg border bg-gray-50">
            <Image
              src={productData.images[selectedImage] || "/placeholder.svg"}
              alt={productData.name}
              fill
              className="object-cover"
              priority
            />
            {productData.discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600">-{productData.discount}%</Badge>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {productData.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square relative overflow-hidden rounded-md border-2 transition-colors ${
                  selectedImage === index ? "border-primary" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${productData.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Image
                src={productData.brands.image_path || "/placeholder.svg"}
                alt={productData.brands.name}
                width={32}
                height={32}
                className="rounded"
              />
              <span className="text-sm text-muted-foreground">{productData.brands.name}</span>
            </div>

            <h1 className="text-3xl font-bold mb-4">{productData.name}</h1>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(productData.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-2">
                  {productData.rating} ({productData.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-primary">{formatPrice(productData.retails_price)}</span>
                {productData.originalPrice > productData.retails_price && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(productData.originalPrice)}
                  </span>
                )}
              </div>

              <Badge
                variant={productData.current_stock > 0 ? "default" : "destructive"}
                className="flex items-center gap-1"
              >
                {productData.current_stock > 0 ? (
                  <>
                    <CheckCircle className="h-3 w-3" />
                    {productData.status}
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3" />
                    Out of Stock
                  </>
                )}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Key Features */}
          <div>
            <h3 className="font-semibold mb-3">Key Features</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <Zap className="h-4 w-4 text-primary" />
                <span>50dB ANC</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Battery className="h-4 w-4 text-primary" />
                <span>30H Battery</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Bluetooth className="h-4 w-4 text-primary" />
                <span>Bluetooth 5.3</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>IPX5 Rated</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantity:</span>
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                max={Math.min(productData.current_stock, 10)}
                disabled={productData.current_stock === 0}
              />
              <span className="text-sm text-muted-foreground">{productData.current_stock} available</span>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleAddToCart} disabled={productData.current_stock === 0} className="flex-1" size="lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                {isInCart ? `In Cart (${cartItem?.quantity})` : "Add to Cart"}
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={isWishlisted ? "text-red-500 border-red-500" : ""}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
              </Button>

              <Button variant="outline" size="lg" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <Truck className="h-4 w-4 text-primary" />
              <span>Free shipping over $50</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <RotateCcw className="h-4 w-4 text-primary" />
              <span>30-day returns</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span>2-year warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specifications">Specifications</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="shipping">Shipping</TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{productData.description}</p>

              <div>
                <h4 className="font-semibold mb-3">Features & Benefits</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {productData.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {productData.specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="font-medium text-sm">{spec.name}</span>
                    <span className="text-sm text-muted-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Reviews</CardTitle>
              <CardDescription>
                {productData.reviewCount} reviews with an average rating of {productData.rating} stars
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Headphones className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Reviews feature coming soon!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shipping" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Shipping & Returns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Shipping Options</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Standard Shipping (5-7 business days): Free on orders over $50</li>
                  <li>• Express Shipping (2-3 business days): $9.99</li>
                  <li>• Next Day Delivery: $19.99 (available in select areas)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Return Policy</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 30-day return window from delivery date</li>
                  <li>• Items must be in original condition and packaging</li>
                  <li>• Free returns for defective items</li>
                  <li>• Return shipping fee applies for change of mind returns</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Brand Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Image
              src={productData.brands.image_path || "/placeholder.svg"}
              alt={productData.brands.name}
              width={40}
              height={40}
              className="rounded"
            />
            About {productData.brands.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{productData.brands.description}</p>
        </CardContent>
      </Card>
    </div>
  )
}
