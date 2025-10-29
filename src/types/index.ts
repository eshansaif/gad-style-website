import { qtyDiscounts } from "@/app/(products)/products/[id]/DetailsWrapper"

// Global type definitions
export interface User {
  id: string
  email: string
  name: string
  image?: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_paths: string[]
  category: string
  stock: number
  rating: number
  retails_price : number
  discount : number
  discount_type : string
  quantity_discounts :qtyDiscounts [],
}

export interface CartItem {
  id: number
  discount_type: string
  discount : number
  name: string
  retails_price: number
  images: string[]
  quantity: number,
  product_item_id? : number,
  quantity_discounts : qtyDiscounts[]
  discounted_id? : number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}
