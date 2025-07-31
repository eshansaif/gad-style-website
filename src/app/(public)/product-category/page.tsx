// "use client"

// import { useState, useMemo } from "react"
// import Image from "next/image"
// import Link from "next/link"
// import { Search, Grid3X3, List, Star, StarHalf, Filter } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
// import { productsData } from "../../../../data/products"
// import ProductCard from "@/components/ProductCard"

// const categories = [
//   { name: "Smartwatches", icon: "/download (5).jpg" },
//   { name: "Fitness Trackers", icon: "/download (6).jpg" },
//   { name: "Smart Glasses", icon: "/download (7).jpg" },
//   { name: "Smart Rings", icon: "/download (8).jpg" },
//   { name: "VR Headsets", icon: "/download (9).jpg" },
// //   { name: "Smart Clothing", icon: "/download (10).jpg" },
//   { name: "Wearable Cameras", icon: "/download (11).jpg" },
//   { name: "Health Monitors", icon: "/download (12).jpg" },
//   { name: "AR Headsets", icon: "/download (13).jpg" },
//   { name: "Bluetooth Headsets", icon: "/download (14).jpg" },
// ];

// const colors = [
//   { name: "Black", value: "black", count: 7, color: "#000000" },
//   { name: "Blue", value: "blue", count: 1, color: "#3B82F6" },
//   { name: "Brown", value: "brown", count: 8, color: "#A16207" },
//   { name: "Burgundy", value: "burgundy", count: 1, color: "#7C2D12" },
//   { name: "Cool Pink", value: "cool-pink", count: 1, color: "#EC4899" },
//   { name: "Deep Purple", value: "deep-purple", count: 1, color: "#7C3AED" },
//   { name: "Green", value: "green", count: 4, color: "#16A34A" },
//   { name: "Orange", value: "orange", count: 1, color: "#EA580C" },
//   { name: "Pink", value: "pink", count: 12, color: "#F472B6" },
//   { name: "Purple", value: "purple", count: 1, color: "#A855F7" },
//   { name: "Red", value: "red", count: 1, color: "#DC2626" },
//   { name: "Rosewood", value: "rosewood", count: 1, color: "#92400E" },
//   { name: "True Coral", value: "true-coral", count: 1, color: "#F97316" },
//   { name: "White", value: "white", count: 3, color: "#FFFFFF" },
//   { name: "Yellow", value: "yellow", count: 3, color: "#EAB308" },
// ]

// const brands = [
//   { name: "Amazon", count: 8 },
//   { name: "Apple", count: 11 },
//   { name: "Ashley", count: 3 },
//   { name: "Asus", count: 3 },
//   { name: "Basett", count: 5 },
//   { name: "Cerave", count: 2 },
//   { name: "Clinique", count: 4 },
// ]

// const priceRanges = [
//   { label: "$0 - $100", min: 0, max: 100 },
//   { label: "$100 - $200", min: 100, max: 200 },
//   { label: "$200 - $500", min: 200, max: 500 },
//   { label: "$500+", min: 500, max: Number.POSITIVE_INFINITY },
// ]

// const ratings = [
//   { stars: 5, count: 20 },
//   { stars: 4, count: 8 },
//   { stars: 3, count: 1 },
// ]

// export default function BeautyFilterPage() {
//   const [selectedColors, setSelectedColors] = useState<string[]>([])
//   const [selectedBrands, setSelectedBrands] = useState<string[]>([])
//   const [selectedPriceRange, setSelectedPriceRange] = useState<string>("")
//   const [selectedRating, setSelectedRating] = useState<number>(0)
//   const [minPrice, setMinPrice] = useState("")
//   const [maxPrice, setMaxPrice] = useState("")
//   const [brandSearch, setBrandSearch] = useState("")
//   const [sortBy, setSortBy] = useState("latest")
//   const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
//   const [showOnSale, setShowOnSale] = useState(false)
//   const [showCount, setShowCount] = useState("28")
//   const [wishlistedItems, setWishlistedItems] = useState<number[]>([])
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

//   const filteredProducts = useMemo(() => {
//     let filtered = [...productsData]

//     // Filter by colors
//     if (selectedColors.length > 0) {
//       filtered = filtered.filter((product) => selectedColors.some((color) => product.colors.includes(color)))
//     }

//     // Filter by brands
//     if (selectedBrands.length > 0) {
//       filtered = filtered.filter((product) => selectedBrands.includes(product.brand))
//     }

//     // Filter by price range
//     if (minPrice || maxPrice) {
//       const min = minPrice ? Number.parseFloat(minPrice) : 0
//       const max = maxPrice ? Number.parseFloat(maxPrice) : Number.POSITIVE_INFINITY
//       filtered = filtered.filter((product) => product.price >= min && product.price <= max)
//     }

//     // Filter by rating
//     if (selectedRating > 0) {
//       filtered = filtered.filter((product) => product.rating >= selectedRating)
//     }

//     // Filter by sale
//     if (showOnSale) {
//       filtered = filtered.filter((product) => product.originalPrice > product.price)
//     }

//     // Sort products
//     switch (sortBy) {
//       case "price-low":
//         filtered.sort((a, b) => a.price - b.price)
//         break
//       case "price-high":
//         filtered.sort((a, b) => b.price - a.price)
//         break
//       case "rating":
//         filtered.sort((a, b) => b.rating - a.rating)
//         break
//       case "latest":
//       default:
//         // Keep original order for latest
//         break
//     }

//     return filtered
//   }, [selectedColors, selectedBrands, minPrice, maxPrice, selectedRating, showOnSale, sortBy])

//   const handleColorToggle = (colorValue: string) => {
//     setSelectedColors((prev) =>
//       prev.includes(colorValue) ? prev.filter((c) => c !== colorValue) : [...prev, colorValue],
//     )
//   }

//   const handleBrandToggle = (brandName: string) => {
//     setSelectedBrands((prev) => (prev.includes(brandName) ? prev.filter((b) => b !== brandName) : [...prev, brandName]))
//   }

//   const handleWishlistToggle = (productId: number) => {
//     setWishlistedItems((prev) =>
//       prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
//     )
//   }

//   const filteredBrands = brands.filter((brand) => brand.name.toLowerCase().includes(brandSearch.toLowerCase()))

//   const renderStars = (rating: number) => {
//     const stars = []
//     const fullStars = Math.floor(rating)
//     const hasHalfStar = rating % 1 !== 0

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
//     }

//     if (hasHalfStar) {
//       stars.push(<StarHalf key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
//     }

//     const emptyStars = 5 - Math.ceil(rating)
//     for (let i = 0; i < emptyStars; i++) {
//       stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
//     }

//     return stars
//   }

//   const FilterContent = () => (
//     <div className="space-y-6">
//       {/* Colors Filter */}
//       <div>
//         <h3 className="font-semibold mb-4">Colors</h3>
//         <div className="space-y-2">
//           {colors.map((color) => (
//             <div key={color.value} className="flex items-center justify-between">
//               <Label className="flex items-center gap-2 cursor-pointer">
//                 <Checkbox
//                   checked={selectedColors.includes(color.value)}
//                   onCheckedChange={() => handleColorToggle(color.value)}
//                 />
//                 <div className="w-4 h-4 rounded border border-gray-300" style={{ backgroundColor: color.color }} />
//                 <span className="text-sm">{color.name}</span>
//               </Label>
//               <span className="text-sm text-gray-500">{color.count}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Brands Filter */}
//       <div>
//         <h3 className="font-semibold mb-4">Brands</h3>
//         <div className="relative mb-3">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//           <Input
//             placeholder="Search brands"
//             value={brandSearch}
//             onChange={(e) => setBrandSearch(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//         <div className="space-y-2 max-h-48 overflow-y-auto">
//           {filteredBrands.map((brand) => (
//             <div key={brand.name} className="flex items-center justify-between">
//               <Label className="flex items-center gap-2 cursor-pointer">
//                 <Checkbox
//                   checked={selectedBrands.includes(brand.name)}
//                   onCheckedChange={() => handleBrandToggle(brand.name)}
//                 />
//                 <span className="text-sm">{brand.name}</span>
//               </Label>
//               <span className="text-sm text-gray-500">({brand.count})</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Price Filter */}
//       <div>
//         <h3 className="font-semibold mb-4">Price</h3>
//         <div className="space-y-2 mb-4">
//           {priceRanges.map((range) => (
//             <Label key={range.label} className="flex items-center gap-2 cursor-pointer">
//               <Checkbox />
//               <span className="text-sm">{range.label}</span>
//             </Label>
//           ))}
//         </div>
//         <div className="flex gap-2">
//           <Input placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} type="number" />
//           <Input placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} type="number" />
//           <Button variant="outline" size="sm">
//             FILTER
//           </Button>
//         </div>
//       </div>

//       {/* Customer Rating */}
//       <div>
//         <h3 className="font-semibold mb-4">Customer Rating</h3>
//         <div className="space-y-2">
//           {ratings.map((rating) => (
//             <Label key={rating.stars} className="flex items-center gap-2 cursor-pointer">
//               <Checkbox
//                 checked={selectedRating === rating.stars}
//                 onCheckedChange={() => setSelectedRating(selectedRating === rating.stars ? 0 : rating.stars)}
//               />
//               <div className="flex items-center gap-1">{renderStars(rating.stars)}</div>
//               <span className="text-sm text-gray-500">({rating.count})</span>
//             </Label>
//           ))}
//         </div>
//       </div>
//     </div>
//   )

//   return (
//     <div className="md:min-h-screen bg-white md:w-10/12 w-11/12 pb-10 mx-auto">
//       {/* Breadcrumb */}
//       <div className="border-b">
//         <div className="mx-auto py-3">
//           <nav className="flex items-center space-x-2 text-sm text-gray-600">
//             <Link href="/" className="hover:text-gray-900">
//               Home
//             </Link>
//             <span>›</span>
//             <Link href="/" className="hover:text-gray-900">
//               Gadget
//             </Link>
//             <span>›</span>
//             <span className="text-gray-900">Wearable Devices</span>
//           </nav>
//         </div>
//       </div>

//       {/* Header */}
//       <div className="py-8">
//         <h1 className="text-3xl font-bold text-center mb-8">Wearable Devices</h1>

//         {/* Category Icons */}
//         <div className="grid md:grid-cols-9 grid-cols-3 justify-center gap-8 mb-12">
//           {categories.map((category) => (
//             <div key={category.name} className="flex flex-col items-center">
//               <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2 hover:bg-gray-200 cursor-pointer transition-colors">
//                 <Image
//                   src={category.icon || "/placeholder.svg"}
//                   alt={category.name}
//                   width={70}
//                   height={70}
//                   className="object-contain rounded-full"
//                 />
//               </div>
//               <span className="text-sm font-medium text-center">{category.name}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div>
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Desktop Sidebar Filters */}
//           <div className="hidden lg:block w-64">
//             <FilterContent />
//           </div>

//           {/* Main Content */}
//           <div className="flex-1">
//             {/* Filter Bar */}
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
//               <div className="flex items-center gap-4">
//                 <span className="text-sm text-gray-600">
//                   Showing 1–{Math.min(Number.parseInt(showCount), filteredProducts.length)} of {filteredProducts.length}
//                 </span>
//                 <Label className="flex items-center gap-2">
//                   <Checkbox checked={showOnSale} onCheckedChange={setShowOnSale} />
//                   <span className="text-sm">Show only products on sale</span>
//                 </Label>
//               </div>

//               <div className="grid grid-cols-2 items-center md:grid-cols-2 gap-4">
//                 {/* Mobile Filter Button */}
//                 <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
//                   <SheetTrigger asChild>
//                     <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
//                       <Filter className="w-4 h-4 mr-2" />
//                       Filters
//                     </Button>
//                   </SheetTrigger>
//                   <SheetContent side="left" className="w-80 overflow-y-auto">
//                     <SheetHeader>
//                       <SheetTitle>Filters</SheetTitle>
//                     </SheetHeader>
//                     <div className="mt-6">
//                       <FilterContent />
//                     </div>
//                   </SheetContent>
//                 </Sheet>

//                 <div className="flex items-center gap-2">
//                   <span className="text-sm">Show:</span>
//                   <Select value={showCount} onValueChange={setShowCount}>
//                     <SelectTrigger className="w-20">
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="28">28</SelectItem>
//                       <SelectItem value="56">56</SelectItem>
//                       <SelectItem value="84">84</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <span className="text-sm">Sort:</span>
//                   <Select value={sortBy} onValueChange={setSortBy}>
//                     <SelectTrigger className="w-40">
//                       <SelectValue />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="latest">Sort by latest</SelectItem>
//                       <SelectItem value="price-low">Price: Low to High</SelectItem>
//                       <SelectItem value="price-high">Price: High to Low</SelectItem>
//                       <SelectItem value="rating">Sort by Rating</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* <div className="hidden sm:flex border rounded">
//                   <Button
//                     variant={viewMode === "grid" ? "default" : "ghost"}
//                     size="sm"
//                     onClick={() => setViewMode("grid")}
//                   >
//                     <Grid3X3 className="w-4 h-4" />
//                   </Button>
//                   <Button
//                     variant={viewMode === "list" ? "default" : "ghost"}
//                     size="sm"
//                     onClick={() => setViewMode("list")}
//                   >
//                     <List className="w-4 h-4" />
//                   </Button>
//                 </div> */}
//               </div>
//             </div>

//             {/* Products Grid */}
//             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4">
//               {filteredProducts.slice(0, Number.parseInt(showCount)).map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   isWishlisted={wishlistedItems.includes(product.id)}
//                   onWishlistToggle={handleWishlistToggle}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Grid3X3, List, Star, StarHalf, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import FilterProductCard from "@/components/FilterProductCard";
import { productsData } from "../../../../data/products";

const categories = [
  { name: "Smartwatches", icon: "/download__5_-removebg-preview.png" },
  { name: "Fitness Trackers", icon: "/download__6_-removebg-preview.png" },
  { name: "Smart Glasses", icon: "/download__7_-removebg-preview.png" },
  { name: "Smart Rings", icon: "/download__8_-removebg-preview.png" },
  { name: "VR Headsets", icon: "/download__9_-removebg-preview.png" },
  { name: "Smart Clothing", icon: "/download__10_-removebg-preview.png" },
  { name: "Wearable Cameras", icon: "/download__11_-removebg-preview.png" },
  { name: "Health Monitors", icon: "/download__12_-removebg-preview.png" },
  { name: "AR Headsets", icon: "/download__13_-removebg-preview.png" },
  { name: "Bluetooth Headsets", icon: "/download__14_-removebg-preview.png" },
];

const colors = [
  { name: "Black", value: "black", count: 7, color: "#000000" },
  { name: "Blue", value: "blue", count: 1, color: "#3B82F6" },
  { name: "Brown", value: "brown", count: 8, color: "#A16207" },
  { name: "Burgundy", value: "burgundy", count: 1, color: "#7C2D12" },
  { name: "Cool Pink", value: "cool-pink", count: 1, color: "#EC4899" },
  { name: "Deep Purple", value: "deep-purple", count: 1, color: "#7C3AED" },
  { name: "Green", value: "green", count: 4, color: "#16A34A" },
  { name: "Orange", value: "orange", count: 1, color: "#EA580C" },
  { name: "Pink", value: "pink", count: 12, color: "#F472B6" },
  { name: "Purple", value: "purple", count: 1, color: "#A855F7" },
  { name: "Red", value: "red", count: 1, color: "#DC2626" },
  { name: "Rosewood", value: "rosewood", count: 1, color: "#92400E" },
  { name: "True Coral", value: "true-coral", count: 1, color: "#F97316" },
  { name: "White", value: "white", count: 3, color: "#FFFFFF" },
  { name: "Yellow", value: "yellow", count: 3, color: "#EAB308" },
];

const brands = [
  { name: "Amazon", count: 8 },
  { name: "Apple", count: 11 },
  { name: "Ashley", count: 3 },
  { name: "Asus", count: 3 },
  { name: "Basett", count: 5 },
  { name: "Cerave", count: 2 },
  { name: "Clinique", count: 4 },
];

const priceRanges = [
  { label: "$0 - $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $500", min: 200, max: 500 },
  { label: "$500+", min: 500, max: Number.POSITIVE_INFINITY },
];

const ratings = [
  { stars: 5, count: 20 },
  { stars: 4, count: 8 },
  { stars: 3, count: 1 },
];

export default function BeautyFilterPage() {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("");
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showOnSale, setShowOnSale] = useState(false);
  const [showCount, setShowCount] = useState("28");
  const [wishlistedItems, setWishlistedItems] = useState<number[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = [...productsData];
    // Filter by colors
    if (selectedColors.length > 0) {
      filtered = filtered.filter((product) =>
        selectedColors.some((color) => product.colors.includes(color))
      );
    }
    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((product) =>
        selectedBrands.includes(product.brand)
      );
    }
    // Filter by price range
    if (minPrice || maxPrice) {
      const min = minPrice ? Number.parseFloat(minPrice) : 0;
      const max = maxPrice
        ? Number.parseFloat(maxPrice)
        : Number.POSITIVE_INFINITY;
      filtered = filtered.filter(
        (product) => product.price >= min && product.price <= max
      );
    }
    // Filter by rating
    if (selectedRating > 0) {
      filtered = filtered.filter((product) => product.rating >= selectedRating);
    }
    // Filter by sale
    if (showOnSale) {
      filtered = filtered.filter(
        (product) =>
          product.originalPrice && product.originalPrice > product.price
      );
    }
    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "latest":
      default:
        // Keep original order for latest
        break;
    }
    return filtered;
  }, [
    selectedColors,
    selectedBrands,
    minPrice,
    maxPrice,
    selectedRating,
    showOnSale,
    sortBy,
  ]);

  const handleColorToggle = (colorValue: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorValue)
        ? prev.filter((c) => c !== colorValue)
        : [...prev, colorValue]
    );
  };

  const handleBrandToggle = (brandName: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const handleWishlistToggle = (productId: number) => {
    setWishlistedItems((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <StarHalf
          key="half"
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      );
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    return stars;
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Colors Filter */}
      <div>
        <h3 className="font-semibold mb-4">Colors</h3>
        <div className="space-y-2">
          {colors.map((color) => (
            <div
              key={color.value}
              className="flex items-center justify-between"
            >
              <Label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedColors.includes(color.value)}
                  onCheckedChange={() => handleColorToggle(color.value)}
                />
                <div
                  className="w-4 h-4 rounded border border-gray-300"
                  style={{ backgroundColor: color.color }}
                />
                <span className="text-sm">{color.name}</span>
              </Label>
              <span className="text-sm text-gray-500">{color.count}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Brands Filter */}
      <div>
        <h3 className="font-semibold mb-4">Brands</h3>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search brands"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {filteredBrands.map((brand) => (
            <div key={brand.name} className="flex items-center justify-between">
              <Label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedBrands.includes(brand.name)}
                  onCheckedChange={() => handleBrandToggle(brand.name)}
                />
                <span className="text-sm">{brand.name}</span>
              </Label>
              <span className="text-sm text-gray-500">({brand.count})</span>
            </div>
          ))}
        </div>
      </div>
      {/* Price Filter */}
      <div>
        <h3 className="font-semibold mb-4">Price</h3>
        <div className="space-y-2 mb-4">
          {priceRanges.map((range) => (
            <Label
              key={range.label}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={
                  selectedPriceRange === range.label ||
                  (minPrice === range.min.toString() &&
                    maxPrice === range.max.toString())
                }
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedPriceRange(range.label);
                    setMinPrice(range.min.toString());
                    setMaxPrice(
                      range.max === Number.POSITIVE_INFINITY
                        ? ""
                        : range.max.toString()
                    );
                  } else {
                    setSelectedPriceRange("");
                    setMinPrice("");
                    setMaxPrice("");
                  }
                }}
              />
              <span className="text-sm">{range.label}</span>
            </Label>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            type="number"
          />
          <Input
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            type="number"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              /* Apply custom price filter logic here if needed */
            }}
          >
            FILTER
          </Button>
        </div>
      </div>
      {/* Customer Rating */}
      <div>
        <h3 className="font-semibold mb-4">Customer Rating</h3>
        <div className="space-y-2">
          {ratings.map((rating) => (
            <Label
              key={rating.stars}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={selectedRating === rating.stars}
                onCheckedChange={() =>
                  setSelectedRating(
                    selectedRating === rating.stars ? 0 : rating.stars
                  )
                }
              />
              <div className="flex items-center gap-1">
                {renderStars(rating.stars)}
              </div>
              <span className="text-sm text-gray-500">({rating.count})</span>
            </Label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="md:min-h-screen bg-white md:w-10/12 w-full pb-10 mt-4 mx-auto px-8 md:px-0 py-2">
    <div className="md:min-h-screen bg-white md:w-10/12 w-full pb-10 mt-4 mx-auto px-8 md:px-0 py-2">
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="mx-auto py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="#" className="hover:text-gray-900">
            <Link href="#" className="hover:text-gray-900">
              Home
            </Link>
            <span>›</span>
            <Link href="#" className="hover:text-gray-900">
            <Link href="#" className="hover:text-gray-900">
              Gadget
            </Link>
            <span>›</span>
            <span className="text-gray-900">Wearable Devices</span>
          </nav>
        </div>
      </div>
      {/* Header */}
      <div className="py-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Wearable Devices
        </h1>
        {/* Category Icons */}
        <div className="w-full mb-10">
          <Swiper
            // slidesPerView={8}
            breakpoints={{
              0: {
                slidesPerView: 3, // Mobile (0px and up)
              },
              640: {
                slidesPerView: 4,
              },
              768: {
                slidesPerView: 6,
              },
              1024: {
                slidesPerView: 8,
              },
            }}
            spaceBetween={20}
            navigation={false}
            pagination={false}
            modules={[Navigation, Pagination]}
            className="mySwiper"
          >
            {categories.map((category) => (
              <SwiperSlide
                key={category.name}
                className="flex flex-col items-center"
              >
                <div className="w-28 h-28 bg-gray-200 rounded-full flex items-center justify-center mb-2 hover:bg-gray-100 cursor-pointer transition-colors hover:border border-gray-300">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.name}
                    width={80}
                    height={80}
                    className="object-contain rounded-full"
                  />
                </div>
                <span className="text-sm font-medium text-center">
                  {category.name}
                </span>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-64">
            <FilterContent />
          </div>
          {/* Main Content */}
          <div className="flex-1">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  Showing 1–
                  {Math.min(
                    Number.parseInt(showCount),
                    filteredProducts.length
                  )}{" "}
                  of {filteredProducts.length}
                </span>
                {/* <Label className="flex items-center gap-2">
                {/* <Label className="flex items-center gap-2">
                  <Checkbox checked={showOnSale} onCheckedChange={setShowOnSale} />
                  <span className="text-sm">Show only products on sale</span>
                </Label> */}
                </Label> */}
              </div>
              <div className="grid grid-cols-2 items-center md:justify-center justify-between justify-items-end md:justify-items-end md:grid-cols-3 gap-4">
              <div className="grid grid-cols-2 items-center md:justify-center justify-between justify-items-end md:justify-items-end md:grid-cols-3 gap-4">
                {/* Mobile Filter Button */}
                <div className="w-full md:hidden block">
                  <Sheet
                    open={mobileFiltersOpen}
                    onOpenChange={setMobileFiltersOpen}
                  >
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="lg:hidden bg-transparent"
                      >
                        <Filter className="w-4 h-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 overflow-y-auto">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm hidden md:block">Show:</span>
                  <span className="text-sm hidden md:block">Show:</span>
                  <Select value={showCount} onValueChange={setShowCount}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="28">28</SelectItem>
                      <SelectItem value="56">56</SelectItem>
                      <SelectItem value="84">84</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm hidden md:block">Sort:</span>
                  <span className="text-sm hidden md:block">Sort:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latest">Sort by latest</SelectItem>
                      <SelectItem value="price-low">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="price-high">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="rating">Sort by Rating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex border rounded w-fit">
                <div className="flex border rounded w-fit">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    className="cursor-pointer"
                    className="cursor-pointer"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    className="cursor-pointer"
                    className="cursor-pointer"
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
                </div>
              </div>
            </div>
            {/* Products Display */}
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 justify-center rounded-xs justify-items-center gap-x-4 border-gray-200 border"
                  : "grid grid-cols-1 gap-y-4"
              }
            >
              {filteredProducts
                .slice(0, Number.parseInt(showCount))
                .map((product) => (
                  <FilterProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistedItems.includes(product.id)}
                    onWishlistToggle={handleWishlistToggle}
                    viewMode={viewMode}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
