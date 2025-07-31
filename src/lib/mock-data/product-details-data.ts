import type { ProductData, RelatedProduct, ReviewData } from "@/types/product";

export const productData: ProductData = {
  id: 70498,
  name: "Realme Buds Air 7 TWS Wireless Earbuds",
  brand: {
    id: 1681,
    name: "Realme",
    logo: "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750090920.png",
    description:
      "Realme is a technology brand that specializes in providing high-quality smartphones and AIoT products with cutting-edge innovation.",
  },
  category: {
    id: 1,
    name: "Audio & Headphones",
    slug: "audio-headphones",
  },
  pricing: {
    current: 4650,
    original: 5999,
    discount_percentage: 22,
  },
  price: 4650,
  original_price: 5999,
  inventory: {
    stock: 99,
    status: "in_stock",
  },
  media: {
    featured_image:
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256251.jpg",
    images: [
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256251.jpg",
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256396.jpg",
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256432.jpg",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
  },
  variants: {
    colors: [
      { id: "white", name: "White", hex: "#FCD34D", img: "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256251.jpg", available: true },
      { id: "black", name: "Black", hex: "#FFFFFF", img: "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256396.jpg", available: true },
      { id: "teal", name: "Teal", hex: "#1F2937", img: "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256432.jpg", available: true },
      { id: "blue", name: "Ocean Blue", hex: "#3B82F6", img: "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256251.jpg", available: false },
    ],
    sizes: [
      { id: "s", name: "S", available: true },
      { id: "m", name: "M", available: true },
      { id: "l", name: "L", available: true },
      { id: "xl", name: "XL", available: false },
    ],
  },
  specifications: [
    {
      category: "Audio",
      items: [
        { name: "Driver Size", value: "12.4mm Dynamic Driver", icon: "volume" },
        { name: "Frequency Response", value: "20Hz - 20kHz", icon: "wave" },
        {
          name: "Active Noise Cancellation",
          value: "Up to 50dB",
          icon: "shield",
        },
        { name: "Audio Codecs", value: "SBC, AAC, LDAC", icon: "music" },
      ],
    },
    {
      category: "Battery & Charging",
      items: [
        {
          name: "Battery Life",
          value: "Up to 30 hours with case",
          icon: "battery",
        },
        {
          name: "Fast Charging",
          value: "10 min = 3 hours playback",
          icon: "zap",
        },
        { name: "Charging Port", value: "USB-C", icon: "plug" },
        { name: "Wireless Charging", value: "Qi Compatible", icon: "wireless" },
      ],
    },
    {
      category: "Connectivity",
      items: [
        { name: "Bluetooth Version", value: "5.3", icon: "bluetooth" },
        { name: "Connection Range", value: "Up to 10 meters", icon: "wifi" },
        {
          name: "Multi-device Pairing",
          value: "Yes (2 devices)",
          icon: "smartphone",
        },
      ],
    },
    {
      category: "Design & Build",
      items: [
        { name: "Water Resistance", value: "IPX5", icon: "droplets" },
        { name: "Weight (per earbud)", value: "4.1g", icon: "feather" },
        { name: "Case Dimensions", value: "65 × 45 × 25mm", icon: "box" },
      ],
    },
  ],
  features: [
    "50dB Hybrid Active Noise Cancellation",
    "30-hour total battery life with charging case",
    "10-minute fast charging for 3 hours playback",
    "IPX5 water resistance rating",
    "Bluetooth 5.3 with dual-device connectivity",
    "Touch controls with customizable gestures",
    "Voice assistant support (Siri, Google Assistant)",
    "Premium build quality with ergonomic design",
    "Transparency mode for ambient awareness",
    "Gaming mode with ultra-low latency",
  ],
  description: {
    desc: "Dive yourself into music while listening to excellence in sound from the realme Buds Air 7 earbuds. A TWS ready to deliver awesome sound from its high-fidelity driver inside. crafted with cutting-edge technology for an unparalleled audio adventure. Has a dual device connectivity feature to keep you connected with your devices. There’s also a triple mic built-in, which lets you have quality communications. While keeping your communication precise, you also get durability against dust and water for letting yourself go into any adventure. Besides that, get revolutionary 3D spatial sound effects to create a 360° listening experience. Power through your day with longer hours of battery life, keeping your music alive for always.",
    images: [
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256251.jpg",
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256396.jpg",
      "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256432.jpg",
    ],
  },
  rating: {
    average: 4.5,
    count: 1247,
  },
  bundles: [
    {
      id: "bundle-1",
      name: "Wireless Charging Case",
      description: "Premium wireless charging case with Qi compatibility",
      price: 1200,
      original_price: 1500,
      image:
        "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256946.jpg",
      stock: 50,
    },
    {
      id: "bundle-2",
      name: "Premium Ear Tips Set",
      description:
        "Memory foam ear tips for enhanced comfort and noise isolation",
      price: 800,
      original_price: 1000,
      image:
        "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256922.jpg",
      stock: 75,
    },
    {
      id: "bundle-3",
      name: "Protective Carrying Pouch",
      description:
        "Durable carrying pouch with premium materials and cable management",
      price: 600,
      original_price: 800,
      image:
        "https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1753256897.jpg",
      stock: 100,
    },
  ],
  seo: {
    meta_title:
      "Realme Buds Air 7 TWS Wireless Earbuds - Premium Audio Experience",
    meta_description:
      "Shop Realme Buds Air 7 TWS Earbuds with 50dB ANC, 30-hour battery, and premium sound quality. Free shipping and 2-year warranty.",
    keywords: [
      "wireless earbuds",
      "noise cancellation",
      "bluetooth headphones",
      "realme audio",
      "tws earbuds",
    ],
  },
};

export const relatedProducts: RelatedProduct[] = [
  {
    id: "related-1",
    name: "Realme Buds Air 6 Pro",
    price: 3999,
    originalPrice: 4999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.3,
    category: "Audio",
    stock: 25,
    discount: 20,
  },
  {
    id: "related-2",
    name: "Realme Watch S2 Pro",
    price: 8999,
    originalPrice: 10999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.6,
    category: "Wearables",
    stock: 15,
    discount: 18,
  },
  {
    id: "related-3",
    name: "Realme Power Bank 20000mAh",
    price: 2499,
    originalPrice: 2999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.4,
    category: "Accessories",
    stock: 40,
    discount: 17,
  },
  {
    id: "related-4",
    name: "Realme 65W SuperDart Charger",
    price: 1999,
    originalPrice: 2499,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.2,
    category: "Accessories",
    stock: 30,
    discount: 20,
  },
  {
    id: "related-5",
    name: "Realme Buds Wireless 3",
    price: 2999,
    originalPrice: 3999,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.1,
    category: "Audio",
    stock: 35,
    discount: 25,
  },
  {
    id: "related-6",
    name: "Realme Smart TV Stick",
    price: 3499,
    originalPrice: 4499,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.3,
    category: "Smart Home",
    stock: 20,
    discount: 22,
  },
];

export const reviewsData: ReviewData = {
  averageRating: 4.75,
  totalReviews: 8,
  ratingBreakdown: {
    5: 6,
    4: 2,
    3: 0,
    2: 0,
    1: 0,
  },
  reviews: [
    {
      id: 1,
      name: "Alex Chen",
      date: "December 15, 2024",
      rating: 5,
      comment:
        "Outstanding audio quality! The ANC is incredibly effective, and the battery life exceeds expectations. Perfect for my daily commute and work calls. The touch controls are responsive and the fit is comfortable for extended use.",
      helpful: 24,
      notHelpful: 2,
      verified: true,
      images: [
        "/placeholder.svg?height=100&width=100",
        "/placeholder.svg?height=100&width=100",
        "/placeholder.svg?height=100&width=100",
      ],
    },
    {
      id: 2,
      name: "Sarah Johnson",
      date: "December 10, 2024",
      rating: 5,
      comment:
        "These earbuds are a game-changer! The sound quality is crisp and clear, bass is punchy without being overwhelming. The case is compact and the wireless charging is super convenient. Highly recommend for anyone looking for premium TWS earbuds.",
      helpful: 18,
      notHelpful: 1,
      verified: true,
      images: [
        "/placeholder.svg?height=100&width=100",
        "/placeholder.svg?height=100&width=100",
      ],
    },
  ],
};
