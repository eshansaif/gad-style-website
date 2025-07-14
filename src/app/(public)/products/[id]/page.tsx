// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Separator } from "@/components/ui/separator";
// // import { ProductCard } from "@/src/components/ui/ProductCard"
// // import { useCartActions } from "@/src/hooks/useCartActions";
// // import { formatPrice } from "@/src/lib/utils";
// import {
//   Heart,
//   Share2,
//   ShoppingCart,
//   Star,
//   Truck,
//   Shield,
//   RotateCcw,
//   CheckCircle,
//   AlertCircle,
//   Zap,
//   Headphones,
//   Battery,
//   Bluetooth,
//   Plus,
//   Minus,
//   Package,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// // import ProductCard from "@/src/components/layout/ProductCard";
// // import WishlistPage from "../../wishlist/page";
// import { Breadcrumb } from "@/components/ui/Breadcrumb";
// import { QuantitySelector } from "@/components/QuantitySelector";
// import { useCartActions } from "@/hooks/useCartActions";
// import ProductCard from "@/components/ProductCard";
// import { formatPrice } from "@/lib/utils";

// // Mock product data with bundle products
// const productData = {
//   brand_id: 1681,
//   id: 70498,
//   name: "Realme Buds Air 7 TWS Earbuds",
//   category_name: "EarBuds",
//   retails_price: 4650,
//   image_path:
//     "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
//   have_variant: "0",
//   current_stock: 99,
//   status: "In stock",
//   specifications: [
//     { name: "Driver Size", value: "12.4mm Dynamic Driver" },
//     { name: "Frequency Response", value: "20Hz - 20kHz" },
//     { name: "Battery Life", value: "Up to 30 hours with case" },
//     { name: "Charging Time", value: "10 minutes for 3 hours playback" },
//     { name: "Connectivity", value: "Bluetooth 5.3" },
//     { name: "Water Resistance", value: "IPX5" },
//     { name: "Active Noise Cancellation", value: "Yes, up to 50dB" },
//     { name: "Weight", value: "4.1g per earbud" },
//   ],
//   brands: {
//     id: 1681,
//     name: "Realme",
//     description:
//       "Realme is a technology brand that specializes in providing high-quality smartphones and AIoT products.",
//     image_path:
//       "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750090920.png",
//     is_topbrand: 0,
//     user_id: 188,
//     created_at: "2025-02-07T17:42:43.000000Z",
//     updated_at: "2025-06-16T16:22:00.000000Z",
//   },
//   description:
//     "Experience premium audio with the Realme Buds Air 7 TWS Earbuds. Featuring advanced Active Noise Cancellation, superior sound quality, and all-day battery life, these earbuds are perfect for music lovers and professionals alike.",
//   features: [
//     "50dB Active Noise Cancellation",
//     "30-hour total battery life",
//     "Fast charging: 10 min = 3 hours",
//     "IPX5 water resistance",
//     "Bluetooth 5.3 connectivity",
//     "Touch controls",
//     "Voice assistant support",
//     "Premium build quality",
//   ],
//   images: [
//     "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//     "/placeholder.svg?height=600&width=600",
//   ],
//   rating: 4.5,
//   reviewCount: 1247,
//   originalPrice: 5999,
//   discount: 22,
//   bundleProducts: [
//     {
//       id: "bundle-1",
//       name: "Wireless Charging Case",
//       price: 1200,
//       originalPrice: 1500,
//       image: "/placeholder.svg?height=200&width=200",
//       description:
//         "Premium wireless charging case compatible with Realme Buds Air 7",
//       stock: 50,
//     },
//     {
//       id: "bundle-2",
//       name: "Premium Ear Tips Set",
//       price: 800,
//       originalPrice: 1000,
//       image: "/placeholder.svg?height=200&width=200",
//       description:
//         "Memory foam ear tips for enhanced comfort and noise isolation",
//       stock: 75,
//     },
//     {
//       id: "bundle-3",
//       name: "Protective Carrying Pouch",
//       price: 600,
//       originalPrice: 800,
//       image: "/placeholder.svg?height=200&width=200",
//       description: "Durable carrying pouch with premium materials",
//       stock: 100,
//     },
//   ],
// };

// // Related products mock data
// const relatedProducts = [
//   {
//     id: "related-1",
//     name: "Realme Buds Air 6 Pro",
//     price: 3999,
//     originalPrice: 4999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.3,
//     category: "EarBuds",
//     stock: 25,
//     description: "Previous generation with great features",
//   },
//   {
//     id: "related-2",
//     name: "Realme Watch S2",
//     price: 8999,
//     originalPrice: 10999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.6,
//     category: "Smartwatch",
//     stock: 15,
//     description: "Smart fitness tracking watch",
//   },
//   {
//     id: "related-3",
//     name: "Realme Power Bank 20000mAh",
//     price: 2499,
//     originalPrice: 2999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.4,
//     category: "Accessories",
//     stock: 40,
//     description: "High capacity power bank",
//   },
//   {
//     id: "related-4",
//     name: "Realme Wireless Charger",
//     price: 1999,
//     originalPrice: 2499,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.2,
//     category: "Accessories",
//     stock: 30,
//     description: "Fast wireless charging pad",
//   },
//   {
//     id: "related-1",
//     name: "Realme Buds Air 6 Pro",
//     price: 3999,
//     originalPrice: 4999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.3,
//     category: "EarBuds",
//     stock: 25,
//     description: "Previous generation with great features",
//   },
//   {
//     id: "related-2",
//     name: "Realme Watch S2",
//     price: 8999,
//     originalPrice: 10999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.6,
//     category: "Smartwatch",
//     stock: 15,
//     description: "Smart fitness tracking watch",
//   },
//   {
//     id: "related-3",
//     name: "Realme Power Bank 20000mAh",
//     price: 2499,
//     originalPrice: 2999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.4,
//     category: "Accessories",
//     stock: 40,
//     description: "High capacity power bank",
//   },
//   {
//     id: "related-4",
//     name: "Realme Wireless Charger",
//     price: 1999,
//     originalPrice: 2499,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.2,
//     category: "Accessories",
//     stock: 30,
//     description: "Fast wireless charging pad",
//   },
//   {
//     id: "related-1",
//     name: "Realme Buds Air 6 Pro",
//     price: 3999,
//     originalPrice: 4999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.3,
//     category: "EarBuds",
//     stock: 25,
//     description: "Previous generation with great features",
//   },
//   {
//     id: "related-2",
//     name: "Realme Watch S2",
//     price: 8999,
//     originalPrice: 10999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.6,
//     category: "Smartwatch",
//     stock: 15,
//     description: "Smart fitness tracking watch",
//   },
//   {
//     id: "related-3",
//     name: "Realme Power Bank 20000mAh",
//     price: 2499,
//     originalPrice: 2999,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.4,
//     category: "Accessories",
//     stock: 40,
//     description: "High capacity power bank",
//   },
//   {
//     id: "related-4",
//     name: "Realme Wireless Charger",
//     price: 1999,
//     originalPrice: 2499,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.2,
//     category: "Accessories",
//     stock: 30,
//     description: "Fast wireless charging pad",
//   },
// ];

// export default function ProductDetailsPage() {
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [selectedBundles, setSelectedBundles] = useState<string[]>([]);
//   const [wishlist, setWishlist] = useState(new Set())
//   const [bundleQuantities, setBundleQuantities] = useState<{
//     [key: string]: number;
//   }>({});
//   const [thumbnailScrollPosition, setThumbnailScrollPosition] = useState(0);

//   const {
//     handleAddToCart,
//     handleBuyNow,
//     handleToggleWishlist,
//     isInCart,
//     isInWishlist,
//     getCartItem,
//   } = useCartActions();

//   const inCart = isInCart(productData.id.toString());
//   const inWishlist = isInWishlist(productData.id.toString());
//   const cartItem = getCartItem(productData.id.toString());

//   // Calculate bundle total
//   const bundleTotal = selectedBundles.reduce((total, bundleId) => {
//     const bundle = productData.bundleProducts.find((b) => b.id === bundleId);
//     const qty = bundleQuantities[bundleId] || 1;
//     return total + (bundle ? bundle.price * qty : 0);
//   }, 0);

//   const totalPrice = productData.retails_price * quantity + bundleTotal;
//   const originalTotalPrice =
//     productData.originalPrice * quantity +
//     selectedBundles.reduce((total, bundleId) => {
//       const bundle = productData.bundleProducts.find((b) => b.id === bundleId);
//       const qty = bundleQuantities[bundleId] || 1;
//       return (
//         total + (bundle ? (bundle.originalPrice || bundle.price) * qty : 0)
//       );
//     }, 0);

//   const totalSavings = originalTotalPrice - totalPrice;

//   const handleBundleToggle = (bundleId: string) => {
//     setSelectedBundles((prev) => {
//       if (prev.includes(bundleId)) {
//         // Remove bundle
//         const newBundles = prev.filter((id) => id !== bundleId);
//         const newQuantities = { ...bundleQuantities };
//         delete newQuantities[bundleId];
//         setBundleQuantities(newQuantities);
//         return newBundles;
//       } else {
//         // Add bundle
//         setBundleQuantities((prev) => ({ ...prev, [bundleId]: 1 }));
//         return [...prev, bundleId];
//       }
//     });
//   };

//   const handleBundleQuantityChange = (
//     bundleId: string,
//     newQuantity: number
//   ) => {
//     if (newQuantity >= 1) {
//       setBundleQuantities((prev) => ({ ...prev, [bundleId]: newQuantity }));
//     }
//   };

//   const handleAddToCartWithBundles = () => {
//     // Add main product
//     handleAddToCart(productData, quantity);
//     // Add selected bundles
//     selectedBundles.forEach((bundleId) => {
//       const bundle = productData.bundleProducts.find((b) => b.id === bundleId);
//       if (bundle) {
//         handleAddToCart(
//           {
//             ...bundle,
//             id: bundle.id,
//             retails_price: bundle.price,
//             image_path: bundle.image,
//           },
//           bundleQuantities[bundleId] || 1
//         );
//       }
//     });
//   };

//   const handleBuyNowWithBundles = () => {
//     // Add main product
//     handleAddToCart(productData, quantity);
//     // Add selected bundles
//     selectedBundles.forEach((bundleId) => {
//       const bundle = productData.bundleProducts.find((b) => b.id === bundleId);
//       if (bundle) {
//         handleAddToCart(
//           {
//             ...bundle,
//             id: bundle.id,
//             retails_price: bundle.price,
//             image_path: bundle.image,
//           },
//           bundleQuantities[bundleId] || 1
//         );
//       }
//     });
//     // Navigate to checkout
//     window.location.href = "/checkout";
//   };

//   const handleShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: productData.name,
//           text: productData.description,
//           url: window.location.href,
//         });
//       } catch (error) {
//         console.log("Error sharing:", error);
//       }
//     } else {
//       // Fallback: copy to clipboard
//       navigator.clipboard.writeText(window.location.href);
//     }
//   };

//   const scrollThumbnails = (direction: "left" | "right") => {
//     const container = document.getElementById("thumbnail-container");
//     if (container) {
//       const scrollAmount = 120;
//       const newPosition =
//         direction === "left"
//           ? Math.max(0, thumbnailScrollPosition - scrollAmount)
//           : Math.min(
//               container.scrollWidth - container.clientWidth,
//               thumbnailScrollPosition + scrollAmount
//             );

//       container.scrollTo({ left: newPosition, behavior: "smooth" });
//       setThumbnailScrollPosition(newPosition);
//     }
//   };

//   const breadcrumbItems = [
//     { label: "Products", href: "/products" },
//     {
//       label: productData.category_name,
//       href: `/products?category=${productData.category_name}`,
//     },
//     { label: productData.name },
//   ];

//   // Generate structured data for SEO
//   const structuredData = {
//     "@context": "https://schema.org/",
//     "@type": "Product",
//     name: productData.name,
//     image: productData.images,
//     description: productData.description,
//     sku: productData.id.toString(),
//     mpn: productData.id.toString(),
//     brand: {
//       "@type": "Brand",
//       name: productData.brands.name,
//       logo: productData.brands.image_path,
//     },
//     category: productData.category_name,
//     offers: {
//       "@type": "Offer",
//       url: typeof window !== "undefined" ? window.location.href : "",
//       priceCurrency: "USD",
//       price: (productData.retails_price / 100).toFixed(2),
//       priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
//         .toISOString()
//         .split("T")[0],
//       itemCondition: "https://schema.org/NewCondition",
//       availability:
//         productData.current_stock > 0
//           ? "https://schema.org/InStock"
//           : "https://schema.org/OutOfStock",
//       seller: {
//         "@type": "Organization",
//         name: "Your Store Name",
//       },
//     },
//     aggregateRating: {
//       "@type": "AggregateRating",
//       ratingValue: productData.rating,
//       reviewCount: productData.reviewCount,
//       bestRating: 5,
//       worstRating: 1,
//     },
//     additionalProperty: productData.specifications.map((spec) => ({
//       "@type": "PropertyValue",
//       name: spec.name,
//       value: spec.value,
//     })),
//   };

//   const breadcrumbStructuredData = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: breadcrumbItems.map((item, index) => ({
//       "@type": "ListItem",
//       position: index + 1,
//       name: item.label,
//       item: item.href
//         ? `${typeof window !== "undefined" ? window.location.origin : ""}${
//             item.href
//           }`
//         : undefined,
//     })),
//   };

//   const handleWishlistToggle = (productId) => {
//     setWishlist((prev) => {
//       const newWishlist = new Set(prev)
//       if (newWishlist.has(productId)) {
//         newWishlist.delete(productId)
//       } else {
//         newWishlist.add(productId)
//       }
//       return newWishlist
//     })
//   }

//   return (
//     <>
//       {/* SEO Structured Data */}
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{
//           __html: JSON.stringify(structuredData),
//         }}
//       />
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{
//           __html: JSON.stringify(breadcrumbStructuredData),
//         }}
//       />

//       <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
//         <div className="container mx-auto px-4 py-8">
//           <Breadcrumb items={breadcrumbItems} />

//           {/* Main Product Section - Full viewport height */}
//           <div className="min-h-[calc(100vh-12rem)] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
//             {/* Product Images */}
//             <div className="space-y-4">
//               <div className="aspect-square relative overflow-hidden rounded-2xl border-2 border-white bg-white shadow-2xl">
//                 <Image
//                   src={productData.images[selectedImage] || "/placeholder.svg"}
//                   alt={`${productData.name} - High quality ${productData.category_name} by ${productData.brands.name}`}
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//                 {productData.discount > 0 && (
//                   <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg">
//                     -{productData.discount}%
//                   </Badge>
//                 )}
//               </div>

//               {/* Scrollable Thumbnails */}
//               <div className="relative">
//                 {productData.images.length > 4 && (
//                   <>
//                     <Button
//                       variant="outline"
//                       size="icon"
//                       className="flex justify-center items-center absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white"
//                       onClick={() => scrollThumbnails("left")}
//                       disabled={thumbnailScrollPosition === 0}
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </Button>
//                     <Button
//                       variant="outline"
//                       size="icon"
//                       className="flex justify-center items-center absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white"
//                       onClick={() => scrollThumbnails("right")}
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </Button>
//                   </>
//                 )}
//                 <div
//                   id="thumbnail-container"
//                   className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
//                   style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//                 >
//                   {productData.images.map((image, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setSelectedImage(index)}
//                       className={`flex-shrink-0 aspect-square w-20 h-20 relative overflow-hidden rounded-xl border-2 transition-all duration-300 ${
//                         selectedImage === index
//                           ? "border-cyan-500 ring-2 ring-cyan-200 shadow-lg scale-105"
//                           : "border-gray-200 hover:border-gray-300 hover:shadow-md"
//                       }`}
//                     >
//                       <Image
//                         src={image || "/placeholder.svg"}
//                         alt={`${productData.name} view ${index + 1}`}
//                         fill
//                         className="object-cover"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Product Info */}
//             <div className="space-y-6 flex flex-col justify-center">
//               <div>
//                 <div className="flex items-center gap-2 mb-3">
//                   <Image
//                     src={productData.brands.image_path || "/placeholder.svg"}
//                     alt={`${productData.brands.name} brand logo`}
//                     width={32}
//                     height={32}
//                     className="rounded"
//                   />
//                   <span className="text-sm text-muted-foreground font-medium">
//                     {productData.brands.name}
//                   </span>
//                 </div>
//                 <h1 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
//                   {productData.name}
//                 </h1>
//                 <div className="flex items-center gap-4 mb-6">
//                   <div className="flex items-center gap-1">
//                     {Array.from({ length: 5 }).map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-5 w-5 ${
//                           i < Math.floor(productData.rating)
//                             ? "fill-yellow-400 text-yellow-400"
//                             : "text-gray-300"
//                         }`}
//                       />
//                     ))}
//                     <span className="text-sm text-muted-foreground ml-2 font-medium">
//                       {productData.rating} ({productData.reviewCount} reviews)
//                     </span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-4 mb-6">
//                   <div className="flex items-center gap-3">
//                     <span className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
//                       {formatPrice(productData.retails_price)}
//                     </span>
//                     {productData.originalPrice > productData.retails_price && (
//                       <span className="text-xl text-muted-foreground line-through">
//                         {formatPrice(productData.originalPrice)}
//                       </span>
//                     )}
//                   </div>
//                   <Badge
//                     variant={
//                       productData.current_stock > 0 ? "default" : "destructive"
//                     }
//                     className={`flex items-center gap-1 ${
//                       productData.current_stock > 0
//                         ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
//                         : ""
//                     }`}
//                   >
//                     {productData.current_stock > 0 ? (
//                       <>
//                         <CheckCircle className="h-3 w-3" />
//                         {productData.status}
//                       </>
//                     ) : (
//                       <>
//                         <AlertCircle className="h-3 w-3" />
//                         Out of Stock
//                       </>
//                     )}
//                   </Badge>
//                 </div>
//               </div>

//               <Separator />

//               {/* Key Features */}
//               <div>
//                 <h3 className="font-semibold mb-4 text-lg">Key Features</h3>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="flex items-center gap-3 text-sm bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
//                     <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                       <Zap className="h-4 w-4 text-white" />
//                     </div>
//                     <span className="font-medium">50dB ANC</span>
//                   </div>
//                   <div className="flex items-center gap-3 text-sm bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
//                     <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                       <Battery className="h-4 w-4 text-white" />
//                     </div>
//                     <span className="font-medium">30H Battery</span>
//                   </div>
//                   <div className="flex items-center gap-3 text-sm bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
//                     <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                       <Bluetooth className="h-4 w-4 text-white" />
//                     </div>
//                     <span className="font-medium">Bluetooth 5.3</span>
//                   </div>
//                   <div className="flex items-center gap-3 text-sm bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
//                     <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                       <Shield className="h-4 w-4 text-white" />
//                     </div>
//                     <span className="font-medium">IPX5 Rated</span>
//                   </div>
//                 </div>
//               </div>

//               <Separator />

//               {/* Bundle Products */}
//               <div>
//                 <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
//                   <Package className="h-5 w-5 text-cyan-600" />
//                   Bundle & Save More
//                 </h3>
//                 <div className="space-y-3 max-h-64 overflow-y-auto">
//                   {productData.bundleProducts.map((bundle) => (
//                     <div
//                       key={bundle.id}
//                       className={`border rounded-xl p-4 transition-all duration-300 ${
//                         selectedBundles.includes(bundle.id)
//                           ? "border-cyan-500 bg-gradient-to-r from-cyan-50 to-blue-50 shadow-md"
//                           : "border-gray-200 bg-white/60 backdrop-blur-sm hover:border-gray-300"
//                       }`}
//                     >
//                       <div className="flex  justify-center items-center  gap-3">
//                         <input
//                           type="checkbox"
//                           checked={selectedBundles.includes(bundle.id)}
//                           onChange={() => handleBundleToggle(bundle.id)}
//                           className="mt-1 accent-cyan-600"
//                           aria-label={`Add ${bundle.name} to bundle`}
//                         />
//                         <div className="flex-1">
//                           <div className="flex items-start gap-3">
//                             <Image
//                               src={bundle.image || "/placeholder.svg"}
//                               alt={bundle.name}
//                               width={60}
//                               height={60}
//                               className="rounded-lg object-cover border border-gray-200"
//                             />
//                             <div className="flex-1">
//                               <h4 className="font-medium text-gray-900">
//                                 {bundle.name}
//                               </h4>
//                               <p className="text-sm text-muted-foreground mb-2">
//                                 {bundle.description}
//                               </p>
//                               <div className="flex items-center gap-2">
//                                 <span className="font-bold text-cyan-600">
//                                   {formatPrice(bundle.price)}
//                                 </span>
//                                 {bundle.originalPrice &&
//                                   bundle.originalPrice > bundle.price && (
//                                     <span className="text-sm text-muted-foreground line-through">
//                                       {formatPrice(bundle.originalPrice)}
//                                     </span>
//                                   )}
//                               </div>
//                             </div>
//                             {selectedBundles.includes(bundle.id) && (
//                               <div className="flex items-center gap-2">
//                                 <Button
//                                   variant="outline"
//                                   size="icon"
//                                   className="h-8 w-8 bg-white border-cyan-200 hover:bg-cyan-50"
//                                   onClick={() =>
//                                     handleBundleQuantityChange(
//                                       bundle.id,
//                                       (bundleQuantities[bundle.id] || 1) - 1
//                                     )
//                                   }
//                                   disabled={
//                                     (bundleQuantities[bundle.id] || 1) <= 1
//                                   }
//                                   aria-label={`Decrease ${bundle.name} quantity`}
//                                 >
//                                   <Minus className="h-3 w-3" />
//                                 </Button>
//                                 <span className="w-8 text-center text-sm font-medium">
//                                   {bundleQuantities[bundle.id] || 1}
//                                 </span>
//                                 <Button
//                                   variant="outline"
//                                   size="icon"
//                                   className="h-8 w-8 bg-white border-cyan-200 hover:bg-cyan-50"
//                                   onClick={() =>
//                                     handleBundleQuantityChange(
//                                       bundle.id,
//                                       (bundleQuantities[bundle.id] || 1) + 1
//                                     )
//                                   }
//                                   disabled={
//                                     (bundleQuantities[bundle.id] || 1) >=
//                                     bundle.stock
//                                   }
//                                   aria-label={`Increase ${bundle.name} quantity`}
//                                 >
//                                   <Plus className="h-3 w-3" />
//                                 </Button>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <Separator />

//               {/* Quantity and Actions */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-4">
//                   <span className="font-medium">Quantity:</span>
//                   <QuantitySelector
//                     value={quantity}
//                     onChange={setQuantity}
//                     max={Math.min(productData.current_stock, 10)}
//                     disabled={productData.current_stock === 0}
//                   />
//                   <span className="text-sm text-muted-foreground">
//                     {productData.current_stock} available
//                   </span>
//                 </div>

//                 {/* Bundle Summary */}
//                 {selectedBundles.length > 0 && (
//                   <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-4 shadow-sm">
//                     <h4 className="font-semibold mb-3 text-cyan-800">
//                       Bundle Summary
//                     </h4>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex justify-between">
//                         <span>Main Product ({quantity}x)</span>
//                         <span>
//                           {formatPrice(productData.retails_price * quantity)}
//                         </span>
//                       </div>
//                       {selectedBundles.map((bundleId) => {
//                         const bundle = productData.bundleProducts.find(
//                           (b) => b.id === bundleId
//                         );
//                         const qty = bundleQuantities[bundleId] || 1;
//                         return bundle ? (
//                           <div key={bundleId} className="flex justify-between">
//                             <span>
//                               {bundle.name} ({qty}x)
//                             </span>
//                             <span>{formatPrice(bundle.price * qty)}</span>
//                           </div>
//                         ) : null;
//                       })}
//                       <Separator className="my-2" />
//                       <div className="flex justify-between font-semibold text-lg">
//                         <span>Total</span>
//                         <span className="text-cyan-600">
//                           {formatPrice(totalPrice)}
//                         </span>
//                       </div>
//                       {totalSavings > 0 && (
//                         <div className="flex justify-between text-green-600 font-medium">
//                           <span>You Save</span>
//                           <span>{formatPrice(totalSavings)}</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex gap-3">
//                   <Button
//                     onClick={
//                       selectedBundles.length > 0
//                         ? handleAddToCartWithBundles
//                         : () => handleAddToCart(productData, quantity)
//                     }
//                     disabled={productData.current_stock === 0}
//                     className="flex justify-center items-center flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-0 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
//                     size="lg"
//                   >
//                     <ShoppingCart className="mr-2 h-5 w-5" />
//                     {inCart ? `In Cart (${cartItem?.quantity})` : "Add to Cart"}
//                   </Button>
//                   <Button
//                     onClick={
//                       selectedBundles.length > 0
//                         ? handleBuyNowWithBundles
//                         : () => handleBuyNow(productData, quantity)
//                     }
//                     disabled={productData.current_stock === 0}
//                     variant="outline"
//                     className="flex-1 border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 hover:border-cyan-600 transition-all duration-300"
//                     size="lg"
//                   >
//                     Buy Now
//                   </Button>
//                   <Button
//                     variant="outline"
//                     size="lg"
//                     onClick={() => handleToggleWishlist(productData)}
//                     className={`border-2 transition-all duration-300 ${
//                       inWishlist
//                         ? "text-red-500 border-red-500 hover:bg-red-50"
//                         : "border-gray-300 hover:border-red-500 hover:text-red-500"
//                     }`}
//                     aria-label={
//                       inWishlist ? "Remove from wishlist" : "Add to wishlist"
//                     }
//                   >
//                     <Heart
//                       className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`}
//                     />
//                   </Button>
//                   <Button
//                     variant="outline"
//                     size="lg"
//                     onClick={handleShare}
//                     className="border-2 border-gray-300 hover:border-cyan-500 hover:text-cyan-600 transition-all duration-300 bg-transparent"
//                     aria-label="Share product"
//                   >
//                     <Share2 className="h-5 w-5" />
//                   </Button>
//                 </div>
//               </div>

//               {/* Shipping Info */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                     <Truck className="h-4 w-4 text-white" />
//                   </div>
//                   <span className="font-medium">Free shipping over $50</span>
//                 </div>
//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                     <RotateCcw className="h-4 w-4 text-white" />
//                   </div>
//                   <span className="font-medium">30-day returns</span>
//                 </div>
//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
//                     <Shield className="h-4 w-4 text-white" />
//                   </div>
//                   <span className="font-medium">2-year warranty</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Product Details Tabs */}
//           <Tabs defaultValue="description" className="mb-12">
//             <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl p-1">
//               <TabsTrigger
//                 value="description"
//                 className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
//               >
//                 Description
//               </TabsTrigger>
//               <TabsTrigger
//                 value="specifications"
//                 className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
//               >
//                 Specifications
//               </TabsTrigger>
//               <TabsTrigger
//                 value="reviews"
//                 className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
//               >
//                 Reviews
//               </TabsTrigger>
//               <TabsTrigger
//                 value="shipping"
//                 className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
//               >
//                 Shipping
//               </TabsTrigger>
//             </TabsList>
//             <TabsContent value="description" className="mt-6">
//               <Card className="bg-white/60 backdrop-blur-sm border border-gray-200 shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-xl">Product Description</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <p className="text-muted-foreground leading-relaxed">
//                     {productData.description}
//                   </p>
//                   <div>
//                     <h4 className="font-semibold mb-3">Features & Benefits</h4>
//                     <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                       {productData.features.map((feature, index) => (
//                         <li
//                           key={index}
//                           className="flex items-center gap-2 text-sm"
//                         >
//                           <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="specifications" className="mt-6">
//               <Card className="bg-white/60 backdrop-blur-sm border border-gray-200 shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-xl">
//                     Technical Specifications
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {productData.specifications.map((spec, index) => (
//                       <div
//                         key={index}
//                         className="flex justify-between py-3 px-4 bg-white/60 rounded-lg border border-gray-100"
//                       >
//                         <span className="font-medium text-sm">{spec.name}</span>
//                         <span className="text-sm text-muted-foreground">
//                           {spec.value}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="reviews" className="mt-6">
//               <Card className="bg-white/60 backdrop-blur-sm border border-gray-200 shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-xl">Customer Reviews</CardTitle>
//                   <CardDescription>
//                     {productData.reviewCount} reviews with an average rating of{" "}
//                     {productData.rating} stars
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-center py-8 text-muted-foreground">
//                     <Headphones className="h-12 w-12 mx-auto mb-4 opacity-50" />
//                     <p>Reviews feature coming soon!</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="shipping" className="mt-6">
//               <Card className="bg-white/60 backdrop-blur-sm border border-gray-200 shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-xl">Shipping & Returns</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div>
//                     <h4 className="font-semibold mb-2">Shipping Options</h4>
//                     <ul className="space-y-2 text-sm text-muted-foreground">
//                       <li>
//                         • Standard Shipping (5-7 business days): Free on orders
//                         over $50
//                       </li>
//                       <li>• Express Shipping (2-3 business days): $9.99</li>
//                       <li>
//                         • Next Day Delivery: $19.99 (available in select areas)
//                       </li>
//                     </ul>
//                   </div>
//                   <div>
//                     <h4 className="font-semibold mb-2">Return Policy</h4>
//                     <ul className="space-y-2 text-sm text-muted-foreground">
//                       <li>• 30-day return window from delivery date</li>
//                       <li>
//                         • Items must be in original condition and packaging
//                       </li>
//                       <li>• Free returns for defective items</li>
//                       <li>
//                         • Return shipping fee applies for change of mind returns
//                       </li>
//                     </ul>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>

//           {/* Related Products */}
//           <div className="mb-12">
//             <h2 className="text-2xl font-bold mb-6">You may also like</h2>
//             <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
//               {relatedProducts.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   isWishlisted={wishlist.has(product.id)}
//                   onWishlistToggle={handleWishlistToggle}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Brand Information */}
//           <Card className="bg-white/60 backdrop-blur-sm border border-gray-200 shadow-lg">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-3">
//                 <Image
//                   src={productData.brands.image_path || "/placeholder.svg"}
//                   alt={`${productData.brands.name} brand logo`}
//                   width={40}
//                   height={40}
//                   className="rounded"
//                 />
//                 About {productData.brands.name}
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-muted-foreground">
//                 {productData.brands.description}
//               </p>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </>
//   );
// }




"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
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
  Battery,
  Bluetooth,
  Plus,
  Minus,
  Package,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ChevronUp,
  ChevronDown,
} from "lucide-react"
import { Breadcrumb } from "@/components/ui/Breadcrumb"
import { QuantitySelector } from "@/components/QuantitySelector"
import { useCartActions } from "@/hooks/useCartActions"
import { formatPrice } from "@/lib/utils"

// API-ready product data structure
interface ProductData {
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

// Mock API response data
const productData: ProductData = {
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
  inventory: {
    stock: 99,
    status: "in_stock",
  },
  media: {
    featured_image: "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
    images: [
      "https://www.outletexpense.xyz/uploads/188-MD.-Alamin/1750967250.jpg",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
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
      { id: "yellow", name: "Cosmic Yellow", hex: "#FCD34D", available: true },
      { id: "white", name: "Pearl White", hex: "#FFFFFF", available: true },
      { id: "black", name: "Midnight Black", hex: "#1F2937", available: true },
      { id: "blue", name: "Ocean Blue", hex: "#3B82F6", available: false },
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
        { name: "Active Noise Cancellation", value: "Up to 50dB", icon: "shield" },
        { name: "Audio Codecs", value: "SBC, AAC, LDAC", icon: "music" },
      ],
    },
    {
      category: "Battery & Charging",
      items: [
        { name: "Battery Life", value: "Up to 30 hours with case", icon: "battery" },
        { name: "Fast Charging", value: "10 min = 3 hours playback", icon: "zap" },
        { name: "Charging Port", value: "USB-C", icon: "plug" },
        { name: "Wireless Charging", value: "Qi Compatible", icon: "wireless" },
      ],
    },
    {
      category: "Connectivity",
      items: [
        { name: "Bluetooth Version", value: "5.3", icon: "bluetooth" },
        { name: "Connection Range", value: "Up to 10 meters", icon: "wifi" },
        { name: "Multi-device Pairing", value: "Yes (2 devices)", icon: "smartphone" },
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
  description:
    "Experience premium audio with the Realme Buds Air 7 TWS Earbuds. Featuring advanced 50dB Hybrid Active Noise Cancellation, superior sound quality with 12.4mm dynamic drivers, and all-day battery life. Perfect for music lovers, professionals, and gamers who demand the best in wireless audio technology.",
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
      image: "/placeholder.svg?height=200&width=200",
      stock: 50,
    },
    {
      id: "bundle-2",
      name: "Premium Ear Tips Set",
      description: "Memory foam ear tips for enhanced comfort and noise isolation",
      price: 800,
      original_price: 1000,
      image: "/placeholder.svg?height=200&width=200",
      stock: 75,
    },
    {
      id: "bundle-3",
      name: "Protective Carrying Pouch",
      description: "Durable carrying pouch with premium materials and cable management",
      price: 600,
      original_price: 800,
      image: "/placeholder.svg?height=200&width=200",
      stock: 100,
    },
  ],
  seo: {
    meta_title: "Realme Buds Air 7 TWS Wireless Earbuds - Premium Audio Experience",
    meta_description:
      "Shop Realme Buds Air 7 TWS Earbuds with 50dB ANC, 30-hour battery, and premium sound quality. Free shipping and 2-year warranty.",
    keywords: ["wireless earbuds", "noise cancellation", "bluetooth headphones", "realme audio", "tws earbuds"],
  },
}

// Related products mock data
const relatedProducts = [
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
]

// Mock reviews data
const reviewsData = {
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
      images: ["/placeholder.svg?height=100&width=100", "/placeholder.svg?height=100&width=100"],
    },
  ],
}

export default function ProductDetailsPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedBundles, setSelectedBundles] = useState<string[]>([])
  const [wishlist, setWishlist] = useState(new Set())
  const [bundleQuantities, setBundleQuantities] = useState<{ [key: string]: number }>({})
  const [showStickyCart, setShowStickyCart] = useState(false)
  const [selectedColor, setSelectedColor] = useState(productData.variants.colors[0].id)
  const [selectedSize, setSelectedSize] = useState(productData.variants.sizes.find((s) => s.available)?.id || "m")
  const [thumbnailScrollTop, setThumbnailScrollTop] = useState(0)
  const [thumbnailScrollPosition, setThumbnailScrollPosition] = useState(0)

  const { handleAddToCart, handleBuyNow, handleToggleWishlist, isInCart, isInWishlist, getCartItem } = useCartActions()

  const inCart = isInCart(productData.id.toString())
  const inWishlist = isInWishlist(productData.id.toString())
  const cartItem = getCartItem(productData.id.toString())

  // Calculate bundle total
  const bundleTotal = selectedBundles.reduce((total, bundleId) => {
    const bundle = productData.bundles?.find((b) => b.id === bundleId)
    const qty = bundleQuantities[bundleId] || 1
    return total + (bundle ? bundle.price * qty : 0)
  }, 0)

  const totalPrice = productData.pricing.current * quantity + bundleTotal
  const originalTotalPrice =
    productData.pricing.original * quantity +
    selectedBundles.reduce((total, bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId)
      const qty = bundleQuantities[bundleId] || 1
      return total + (bundle ? bundle.original_price * qty : 0)
    }, 0)

  const totalSavings = originalTotalPrice - totalPrice

  // Scroll detection for sticky cart
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setShowStickyCart(scrollPosition > 800)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleBundleToggle = (bundleId: string) => {
    setSelectedBundles((prev) => {
      if (prev.includes(bundleId)) {
        const newBundles = prev.filter((id) => id !== bundleId)
        const newQuantities = { ...bundleQuantities }
        delete newQuantities[bundleId]
        setBundleQuantities(newQuantities)
        return newBundles
      } else {
        setBundleQuantities((prev) => ({ ...prev, [bundleId]: 1 }))
        return [...prev, bundleId]
      }
    })
  }

  const handleBundleQuantityChange = (bundleId: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      setBundleQuantities((prev) => ({ ...prev, [bundleId]: newQuantity }))
    }
  }

  const handleAddToCartWithBundles = () => {
    handleAddToCart(productData, quantity)
    selectedBundles.forEach((bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId)
      if (bundle) {
        handleAddToCart(
          {
            ...bundle,
            id: bundle.id,
            retails_price: bundle.price,
            image_path: bundle.image,
          },
          bundleQuantities[bundleId] || 1,
        )
      }
    })
  }

  const handleBuyNowWithBundles = () => {
    handleAddToCart(productData, quantity)
    selectedBundles.forEach((bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId)
      if (bundle) {
        handleAddToCart(
          {
            ...bundle,
            id: bundle.id,
            retails_price: bundle.price,
            image_path: bundle.image,
          },
          bundleQuantities[bundleId] || 1,
        )
      }
    })
    window.location.href = "/checkout"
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
      navigator.clipboard.writeText(window.location.href)
    }
  }

  const scrollThumbnails = (direction: "up" | "down" | "left" | "right") => {
    const container =
      document.getElementById("thumbnail-container") || document.getElementById("thumbnail-container-mobile")
    if (container) {
      const scrollAmount = 100
      if (direction === "up" || direction === "down") {
        // Desktop vertical scrolling
        const newPosition =
          direction === "up"
            ? Math.max(0, thumbnailScrollTop - scrollAmount)
            : Math.min(container.scrollHeight - container.clientHeight, thumbnailScrollTop + scrollAmount)
        container.scrollTo({ top: newPosition, behavior: "smooth" })
        setThumbnailScrollTop(newPosition)
      } else {
        // Mobile horizontal scrolling
        const newPosition =
          direction === "left"
            ? Math.max(0, thumbnailScrollPosition - scrollAmount)
            : Math.min(container.scrollWidth - container.clientWidth, thumbnailScrollPosition + scrollAmount)
        container.scrollTo({ left: newPosition, behavior: "smooth" })
        setThumbnailScrollPosition(newPosition)
      }
    }
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Electronics", href: "/electronics" },
    { label: productData.category.name, href: `/category/${productData.category.slug}` },
    { label: productData.name },
  ]

  const handleWishlistToggle = (productId) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId)
      } else {
        newWishlist.add(productId)
      }
      return newWishlist
    })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const getStockStatus = () => {
    if (productData.inventory.status === "out_of_stock") return { text: "Out of Stock", color: "destructive" }
    if (productData.inventory.status === "low_stock") return { text: "Low Stock", color: "warning" }
    return { text: "In Stock", color: "success" }
  }

  const stockStatus = getStockStatus()

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Sticky Cart Bar */}
        {showStickyCart && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-lg backdrop-blur-sm">
            <div className="container mx-auto px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={productData.media.featured_image || "/placeholder.svg"}
                    alt={productData.name}
                    width={50}
                    height={50}
                    className="rounded-lg object-cover border"
                  />
                  <div>
                    <h3 className="font-medium text-sm text-gray-900">{productData.name}</h3>
                    <p className="text-sm text-gray-600">Total: {formatPrice(totalPrice)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={
                      selectedBundles.length > 0 ? handleBuyNowWithBundles : () => handleBuyNow(productData, quantity)
                    }
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-6 shadow-lg"
                  >
                    Buy Now
                  </Button>
                  <Button
                    onClick={
                      selectedBundles.length > 0
                        ? handleAddToCartWithBundles
                        : () => handleAddToCart(productData, quantity)
                    }
                    variant="outline"
                    className="border-blue-200 text-blue-600 hover:bg-blue-50"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main container with proper spacing */}
        <div className="container mx-auto px-4 lg:px-8 xl:px-12 py-6 max-w-9xl">
          <Breadcrumb items={breadcrumbItems} />

          {/* Main Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
            {/* Product Images - Responsive Layout */}
            <div>
              {/* Desktop Layout - Thumbnails on Left */}
              <div className="hidden lg:flex gap-4">
                {/* Thumbnail Images - Vertical Scrollable Container - Match Main Image Height */}
                <div className="relative w-20 flex-shrink-0">
                  {productData.media.images.length > 6 && (
                    <>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white/90 border-gray-200 shadow-md hover:bg-white"
                        onClick={() => scrollThumbnails("up")}
                        disabled={thumbnailScrollTop === 0}
                      >
                        <ChevronUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10 h-6 w-6 bg-white/90 border-gray-200 shadow-md hover:bg-white"
                        onClick={() => scrollThumbnails("down")}
                      >
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </>
                  )}
                  <div
                    id="thumbnail-container"
                    className="flex flex-col gap-3 h-[500px] overflow-y-auto scrollbar-hide py-2"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {productData.media.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`aspect-square w-20 h-20 relative overflow-hidden rounded-lg border-2 transition-all duration-200 flex-shrink-0 ${
                          selectedImage === index
                            ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                            : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${productData.name} view ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Product Image - Desktop */}
                <div className="flex-1">
                  <div className="aspect-square relative overflow-hidden rounded-xl border bg-white shadow-lg h-[500px]">
                    <Image
                      src={productData.media.images[selectedImage] || "/placeholder.svg"}
                      alt={`${productData.name} - Premium ${productData.category.name} by ${productData.brand.name}`}
                      fill
                      className="object-cover"
                      priority
                    />
                    {productData.pricing.discount_percentage > 0 && (
                      <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg">
                        -{productData.pricing.discount_percentage}% OFF
                      </Badge>
                    )}
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleToggleWishlist(productData)}
                        className={`h-10 w-10 bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white transition-all ${
                          inWishlist ? "text-red-500 border-red-200" : "hover:text-red-500"
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleShare}
                        className="h-10 w-10 bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white"
                      >
                        <Share2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Layout - Thumbnails at Bottom */}
              <div className="lg:hidden space-y-4">
                {/* Main Product Image - Mobile */}
                <div className="aspect-square relative overflow-hidden rounded-xl border bg-white shadow-lg">
                  <Image
                    src={productData.media.images[selectedImage] || "/placeholder.svg"}
                    alt={`${productData.name} - Premium ${productData.category.name} by ${productData.brand.name}`}
                    fill
                    className="object-cover"
                    priority
                  />
                  {productData.pricing.discount_percentage > 0 && (
                    <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg">
                      -{productData.pricing.discount_percentage}% OFF
                    </Badge>
                  )}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleToggleWishlist(productData)}
                      className={`h-10 w-10 bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white transition-all ${
                        inWishlist ? "text-red-500 border-red-200" : "hover:text-red-500"
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleShare}
                      className="h-10 w-10 bg-white/90 backdrop-blur-sm border-gray-200 shadow-md hover:bg-white"
                    >
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Thumbnail Images - Horizontal Scrollable for Mobile */}
                <div className="relative">
                  {productData.media.images.length > 4 && (
                    <>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 border-gray-200 shadow-md hover:bg-white"
                        onClick={() => scrollThumbnails("left")}
                        disabled={thumbnailScrollPosition === 0}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/90 border-gray-200 shadow-md hover:bg-white"
                        onClick={() => scrollThumbnails("right")}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                  <div
                    id="thumbnail-container-mobile"
                    className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {productData.media.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 aspect-square w-20 h-20 relative overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                          selectedImage === index
                            ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                            : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${productData.name} view ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src={productData.brand.logo || "/placeholder.svg"}
                    alt={`${productData.brand.name} brand logo`}
                    width={32}
                    height={32}
                    className="rounded-lg border"
                  />
                  <div>
                    <span className="text-sm font-medium text-blue-600">{productData.brand.name}</span>
                    <p className="text-xs text-gray-500">{productData.category.name}</p>
                  </div>
                </div>
                <h1 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900 leading-tight">{productData.name}</h1>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(productData.rating.average)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{productData.rating.average}</span>
                    <span className="text-sm text-gray-500">({productData.rating.count.toLocaleString()} reviews)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      {formatPrice(productData.pricing.current)}
                    </span>
                    {productData.pricing.original > productData.pricing.current && (
                      <span className="text-xl text-gray-500 line-through">
                        {formatPrice(productData.pricing.original)}
                      </span>
                    )}
                    {productData.pricing.discount_percentage > 0 && (
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-0">
                        Save {formatPrice(productData.pricing.original - productData.pricing.current)}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-3">
                <Badge
                  variant={stockStatus.color === "success" ? "default" : "destructive"}
                  className={`${
                    stockStatus.color === "success"
                      ? "bg-green-100 text-green-800 hover:bg-green-200"
                      : stockStatus.color === "warning"
                        ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                        : ""
                  } border-0`}
                >
                  {stockStatus.color === "success" ? (
                    <CheckCircle className="h-3 w-3 mr-1" />
                  ) : (
                    <AlertCircle className="h-3 w-3 mr-1" />
                  )}
                  {stockStatus.text}
                </Badge>
                {productData.inventory.stock > 0 && (
                  <span className="text-sm text-gray-600">{productData.inventory.stock} units available</span>
                )}
              </div>

              {/* Color Selection */}
              {productData.variants.colors.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 text-gray-900">
                    Color: {productData.variants.colors.find((c) => c.id === selectedColor)?.name}
                  </h3>
                  <div className="flex gap-3">
                    {productData.variants.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        disabled={!color.available}
                        className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                          selectedColor === color.id
                            ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                            : "border-gray-300 hover:border-blue-300"
                        } ${!color.available ? "opacity-50 cursor-not-allowed" : ""}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {!color.available && (
                          <div className="w-full h-full rounded-full bg-gray-400/50 flex items-center justify-center">
                            <div className="w-6 h-0.5 bg-gray-600 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {productData.variants.sizes.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 text-gray-900">
                    Size: {productData.variants.sizes.find((s) => s.id === selectedSize)?.name}
                  </h3>
                  <div className="flex gap-2">
                    {productData.variants.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.id)}
                        disabled={!size.available}
                        className={`w-12 h-12 rounded-lg border-2 transition-all duration-200 font-semibold ${
                          selectedSize === size.id
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-300 hover:border-blue-300 text-gray-700"
                        } ${!size.available ? "opacity-50 cursor-not-allowed line-through" : ""}`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features */}
              <div>
                <h3 className="font-semibold mb-4 text-gray-900">Key Features</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 text-sm bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                    <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">50dB ANC</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                    <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                      <Battery className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">30H Battery</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                    <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                      <Bluetooth className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">Bluetooth 5.3</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                    <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                      <Shield className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-700">IPX5 Rated</span>
                  </div>
                </div>
              </div>

              {/* Coupon Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg shadow-sm">
                      <Package className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-900">Special Offers</h4>
                      <p className="text-sm text-blue-700">Get $15 off with new buyer coupon</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-300 text-blue-700 hover:bg-blue-100 bg-white/80"
                  >
                    Claim Now
                  </Button>
                </div>
              </div>

              {/* Bundle Products */}
              {productData.bundles && productData.bundles.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2 text-gray-900">
                    <Package className="h-5 w-5 text-blue-600" />
                    Frequently Bought Together
                  </h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {productData.bundles.map((bundle) => (
                      <div
                        key={bundle.id}
                        className={`border rounded-xl p-4 transition-all duration-200 ${
                          selectedBundles.includes(bundle.id)
                            ? "border-blue-500 bg-blue-50 shadow-md"
                            : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="checkbox"
                            checked={selectedBundles.includes(bundle.id)}
                            onChange={() => handleBundleToggle(bundle.id)}
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <Image
                            src={bundle.image || "/placeholder.svg"}
                            alt={bundle.name}
                            width={60}
                            height={60}
                            className="rounded-lg object-cover border border-gray-200"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">{bundle.name}</h4>
                            <p className="text-sm text-gray-600 mb-2">{bundle.description}</p>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-blue-600">{formatPrice(bundle.price)}</span>
                              {bundle.original_price > bundle.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  {formatPrice(bundle.original_price)}
                                </span>
                              )}
                            </div>
                          </div>
                          {selectedBundles.includes(bundle.id) && (
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-white border-blue-200 hover:bg-blue-50"
                                onClick={() =>
                                  handleBundleQuantityChange(bundle.id, (bundleQuantities[bundle.id] || 1) - 1)
                                }
                                disabled={(bundleQuantities[bundle.id] || 1) <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center text-sm font-medium">
                                {bundleQuantities[bundle.id] || 1}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-white border-blue-200 hover:bg-blue-50"
                                onClick={() =>
                                  handleBundleQuantityChange(bundle.id, (bundleQuantities[bundle.id] || 1) + 1)
                                }
                                disabled={(bundleQuantities[bundle.id] || 1) >= bundle.stock}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Actions */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-gray-900">Quantity:</span>
                  <QuantitySelector
                    value={quantity}
                    onChange={setQuantity}
                    max={Math.min(productData.inventory.stock, 10)}
                    disabled={productData.inventory.status === "out_of_stock"}
                  />
                </div>

                {/* Bundle Summary */}
                {selectedBundles.length > 0 && (
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 shadow-sm">
                    <h4 className="font-semibold mb-3 text-blue-900">Bundle Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Main Product ({quantity}x)</span>
                        <span className="font-medium">{formatPrice(productData.pricing.current * quantity)}</span>
                      </div>
                      {selectedBundles.map((bundleId) => {
                        const bundle = productData.bundles?.find((b) => b.id === bundleId)
                        const qty = bundleQuantities[bundleId] || 1
                        return bundle ? (
                          <div key={bundleId} className="flex justify-between">
                            <span className="text-gray-700">
                              {bundle.name} ({qty}x)
                            </span>
                            <span className="font-medium">{formatPrice(bundle.price * qty)}</span>
                          </div>
                        ) : null
                      })}
                      <Separator className="my-2" />
                      <div className="flex justify-between font-bold text-lg">
                        <span className="text-gray-900">Total</span>
                        <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                      {totalSavings > 0 && (
                        <div className="flex justify-between text-green-600 font-semibold">
                          <span>You Save</span>
                          <span>{formatPrice(totalSavings)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={
                      selectedBundles.length > 0
                        ? handleAddToCartWithBundles
                        : () => handleAddToCart(productData, quantity)
                    }
                    disabled={productData.inventory.status === "out_of_stock"}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    size="lg"
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    {inCart ? `In Cart (${cartItem?.quantity})` : "Add to Cart"}
                  </Button>
                  <Button
                    onClick={
                      selectedBundles.length > 0 ? handleBuyNowWithBundles : () => handleBuyNow(productData, quantity)
                    }
                    disabled={productData.inventory.status === "out_of_stock"}
                    variant="outline"
                    className="flex-1 border-2 border-blue-500 text-blue-600 hover:bg-blue-50 font-semibold"
                    size="lg"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>

              {/* Shipping & Service Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                    <Truck className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Free Shipping</p>
                    <p className="text-gray-600">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                    <RotateCcw className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Easy Returns</p>
                    <p className="text-gray-600">30-day return policy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
                    <Shield className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Warranty</p>
                    <p className="text-gray-600">2-year coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <Tabs defaultValue="description" className="mb-8">
            <TabsList className="grid w-full grid-cols-4 bg-white rounded-xl p-1 border border-gray-200 shadow-sm">
              <TabsTrigger
                value="description"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md rounded-lg font-medium transition-all duration-200"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="specifications"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md rounded-lg font-medium transition-all duration-200"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md rounded-lg font-medium transition-all duration-200"
              >
                Reviews
              </TabsTrigger>
              <TabsTrigger
                value="shipping"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md rounded-lg font-medium transition-all duration-200"
              >
                Shipping
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Product Description</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-700 leading-relaxed">{productData.description}</p>
                  <div>
                    <h4 className="font-semibold mb-4 text-gray-900">Key Features & Benefits</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {productData.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {productData.specifications.map((category, categoryIndex) => (
                      <div key={categoryIndex}>
                        <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b border-gray-200 pb-2">
                          {category.category}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {category.items.map((spec, specIndex) => (
                            <div
                              key={specIndex}
                              className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg border border-gray-100"
                            >
                              <span className="font-medium text-sm text-gray-900">{spec.name}</span>
                              <span className="text-sm text-gray-600 font-medium">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-center text-2xl font-bold text-gray-900">Customer Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Reviews Summary */}
                  <div className="flex flex-col lg:flex-row gap-8 mb-8">
                    <div className="lg:w-1/3">
                      <div className="text-center">
                        <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                          {reviewsData.averageRating}
                        </div>
                        <div className="flex justify-center mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < Math.floor(reviewsData.averageRating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-gray-600">{reviewsData.totalReviews} reviews</p>
                      </div>

                      {/* Rating Breakdown */}
                      <div className="mt-6 space-y-2">
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <div key={rating} className="flex items-center gap-2">
                            <span className="text-sm w-2">{rating}</span>
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{
                                  width: `${(reviewsData.ratingBreakdown[rating] / reviewsData.totalReviews) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm w-4">{reviewsData.ratingBreakdown[rating]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:w-2/3">
                      <div className="flex justify-between items-center mb-4">
                        <p className="text-gray-600">Showing 1 - 2 of {reviewsData.totalReviews} reviews</p>
                        <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg">
                          Write a Review
                        </Button>
                      </div>

                      {/* Individual Reviews */}
                      <div className="space-y-6">
                        {reviewsData.reviews.map((review) => (
                          <div key={review.id} className="border-b border-gray-200 pb-6">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-semibold">{review.name.charAt(0)}</span>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="flex">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-4 w-4 ${
                                          i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <span className="font-semibold text-gray-900">{review.name}</span>
                                  {review.verified && (
                                    <Badge className="bg-green-100 text-green-800 text-xs border-0">
                                      Verified Purchase
                                    </Badge>
                                  )}
                                  <span className="text-gray-500 text-sm">— {review.date}</span>
                                </div>
                                <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                                {/* Review Images */}
                                {review.images && review.images.length > 0 && (
                                  <div className="flex gap-2 mb-4">
                                    {review.images.map((image, index) => (
                                      <Image
                                        key={index}
                                        src={image || "/placeholder.svg"}
                                        alt={`Review image ${index + 1}`}
                                        width={80}
                                        height={80}
                                        className="rounded-lg object-cover border border-gray-200"
                                      />
                                    ))}
                                  </div>
                                )}

                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span>Was this helpful?</span>
                                  <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                                    👍 {review.helpful}
                                  </button>
                                  <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                                    👎 {review.notHelpful}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="shipping" className="mt-6">
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Shipping & Returns</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900">Shipping Options</h4>
                    <ul className="space-y-3 text-sm text-gray-700">
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-green-100">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                        <span>
                          <strong>Standard Shipping (5-7 business days):</strong> Free on orders over $50
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-blue-100">
                          <Zap className="h-4 w-4 text-blue-600" />
                        </div>
                        <span>
                          <strong>Express Shipping (2-3 business days):</strong> $9.99
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-purple-100">
                          <Truck className="h-4 w-4 text-purple-600" />
                        </div>
                        <span>
                          <strong>Next Day Delivery:</strong> $19.99 (available in select areas)
                        </span>
                      </li>
                    </ul>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900">Return Policy</h4>
                    <ul className="space-y-3 text-sm text-gray-700">
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-green-100">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                        <span>30-day return window from delivery date</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-blue-100">
                          <Package className="h-4 w-4 text-blue-600" />
                        </div>
                        <span>Items must be in original condition and packaging</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-green-100">
                          <RotateCcw className="h-4 w-4 text-green-600" />
                        </div>
                        <span>Free returns for defective items</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="p-1 rounded-full bg-yellow-100">
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                        </div>
                        <span>Return shipping fee applies for change of mind returns</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Related Products */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 bg-white border-gray-200 hover:bg-gray-50">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-white border-gray-200 hover:bg-gray-50">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {relatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="aspect-square relative overflow-hidden rounded-t-xl">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute top-2 right-2 h-8 w-8 bg-white/90 hover:bg-white border-gray-200 shadow-sm"
                      onClick={() => handleWishlistToggle(product.id)}
                    >
                      <Heart className={`h-4 w-4 ${wishlist.has(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </Button>
                    {product.discount > 0 && (
                      <Badge className="absolute top-2 left-2 bg-red-500 text-white text-xs border-0">
                        -{product.discount}%
                      </Badge>
                    )}
                  </div>
                  <div className="p-3 space-y-2">
                    <h3 className="font-medium text-sm line-clamp-2 text-gray-900">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-600">{formatPrice(product.price)}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-600">({product.rating})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* You May Like Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-900">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {relatedProducts.slice(0, 5).map((product) => (
                <div
                  key={`like-${product.id}`}
                  className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="aspect-square relative overflow-hidden rounded-t-xl">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Badge className="absolute top-2 left-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs border-0">
                      New Buyer Discount
                    </Badge>
                  </div>
                  <div className="p-3 space-y-1">
                    <h3 className="font-medium text-sm line-clamp-2 text-gray-900">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-blue-600">{formatPrice(product.price)}</span>
                      <span className="text-xs text-green-600 font-medium">-{product.discount}%</span>
                    </div>
                    <p className="text-xs text-green-600">Free Shipping | Fast Delivery</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Information */}
          <Card className="bg-white border border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-gray-900">
                <Image
                  src={productData.brand.logo || "/placeholder.svg"}
                  alt={`${productData.brand.name} brand logo`}
                  width={48}
                  height={48}
                  className="rounded-lg border border-gray-200"
                />
                About {productData.brand.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{productData.brand.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Scroll to Top Button */}
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
          size="icon"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </>
  )
}
