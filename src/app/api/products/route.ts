import { type NextRequest, NextResponse } from "next/server"
import type { Product } from "@/src/types"

// Mock data - replace with your actual data source
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 299.99,
    image: "/placeholder.svg?height=400&width=400",
    category: "Electronics",
    stock: 15,
    rating: 4.5,
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    description: "Track your fitness goals with this advanced smartwatch",
    price: 199.99,
    image: "/placeholder.svg?height=400&width=400",
    category: "Electronics",
    stock: 8,
    rating: 4.2,
  },
  {
    id: "3",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt",
    price: 29.99,
    image: "/placeholder.svg?height=400&width=400",
    category: "Clothing",
    stock: 25,
    rating: 4.7,
  },
  {
    id: "4",
    name: "Professional Camera Lens",
    description: "50mm prime lens for professional photography",
    price: 899.99,
    image: "/placeholder.svg?height=400&width=400",
    category: "Photography",
    stock: 5,
    rating: 4.9,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const limit = searchParams.get("limit")

  let filteredProducts = mockProducts

  if (category) {
    filteredProducts = filteredProducts.filter((product) => product.category.toLowerCase() === category.toLowerCase())
  }

  if (limit) {
    filteredProducts = filteredProducts.slice(0, Number.parseInt(limit))
  }

  return NextResponse.json(filteredProducts)
}
