export interface ProductData {
  id: number
  name: string
  brand: {
    id: number
    name: string
    logo: string
    description: string
  }
  category: {
    id: number
    name: string
    slug: string
  }
  pricing: {
    current: number
    original: number
    discount_percentage: number
  }
  inventory: {
    stock: number
    status: "in_stock" | "out_of_stock" | "low_stock"
  }
  media: {
    images: string[]
    featured_image: string
  }
  variants: {
    colors: Array<{
      id: string
      name: string
      hex: string
      available: boolean
    }>
    sizes: Array<{
      id: string
      name: string
      available: boolean
    }>
  }
  specifications: Array<{
    category: string
    items: Array<{
      name: string
      value: string
      icon?: string
    }>
  }>
  features: string[]
  description: string
  rating: {
    average: number
    count: number
  }
  bundles?: Array<{
    id: string
    name: string
    description: string
    price: number
    original_price: number
    image: string
    stock: number
  }>
  seo: {
    meta_title: string
    meta_description: string
    keywords: string[]
  }
}

export interface RelatedProduct {
  id: number
  name: string
  retails_price: number
  originalPrice: number
  image_path: string
  rating: number
  category: string
  stock: number
  discount: number
  discount_type : string
}

export interface ReviewData {
  averageRating: number
  totalReviews: number
  ratingBreakdown: {
    5: number
    4: number
    3: number
    2: number
    1: number
  }
  reviews: Array<{
    id: number
    name: string
    date: string
    rating: number
    comment: string
    helpful: number
    notHelpful: number
    verified: boolean
    images?: string[]
  }>
}
