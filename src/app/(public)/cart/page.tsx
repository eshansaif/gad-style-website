// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
// import { Input } from "@/components/ui/input";
// import { useAppSelector, useAppDispatch } from "@/store/hooks";
// import { useCartActions } from "@/hooks/useCartActions";
// import { loadCartFromStorage } from "@/store/slices/cartSlice";
// import { formatPrice } from "@/lib/utils";
// import {
//   X,
//   Plus,
//   Minus,
//   ShoppingCart,
//   ArrowRight,
//   Star,
//   Clock,
//   Apple,
//   Tag,
// } from "lucide-react";
// import ProductCard from "@/components/ProductCard";
// import Step from "@/components/Step";

// // Mock recommended products
// const recommendedProducts = [
//   {
//     id: "rec-1",
//     name: "Classic Sweater",
//     price: 6900,
//     originalPrice: 8900,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.5,
//     category: "Fashion",
//     stock: 25,
//     description: "Comfortable classic sweater",
//   },
//   {
//     id: "rec-2",
//     name: "Flowers Dresses",
//     price: 9000,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.7,
//     category: "Fashion",
//     stock: 15,
//     description: "Beautiful floral dress",
//   },
//   {
//     id: "rec-3",
//     name: "Young Flowers",
//     price: 6900,
//     originalPrice: 7800,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.3,
//     category: "Fashion",
//     stock: 30,
//     description: "Trendy floral pattern",
//     badge: "LIMITED",
//   },
//   {
//     id: "rec-4",
//     name: "Yellow Puffy",
//     price: 9900,
//     originalPrice: 10900,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.6,
//     category: "Fashion",
//     stock: 20,
//     description: "Stylish puffy jacket",
//   },
//   {
//     id: "rec-5",
//     name: "Sweatshirt Slogan",
//     price: 9000,
//     image: "/placeholder.svg?height=300&width=300",
//     rating: 4.4,
//     category: "Fashion",
//     stock: 35,
//     description: "Trendy slogan sweatshirt",
//   },
// ];

// // Mock customer reviews
// const customerReviews = [
//   {
//     id: 1,
//     name: "Steve Alia",
//     rating: 5,
//     comment:
//       "By far the most comfortable clothes label I've ever worn. Perfect for long travels.",
//     avatar: "/download.jpg",
//   },
//   {
//     id: 2,
//     name: "Eric Rowen",
//     rating: 5,
//     comment:
//       "The colors exactly what I was looking for! I would definitely order again.",
//     avatar: "/download (1).jpg",
//   },
//   {
//     id: 3,
//     name: "Ardell",
//     rating: 5,
//     comment:
//       "This was my first order and I was super pleased. Quick service at a good price.",
//     avatar: "/download (2).jpg",
//   },
// ];

// export default function CartPage() {
//   const dispatch = useAppDispatch();
//   const cartItems = useAppSelector((state) => state.cart.items);
//   const cartTotal = useAppSelector((state) => state.cart.total);
//   const cartItemCount = useAppSelector((state) => state.cart.itemCount);
//   const [showAll, setShowAll] = useState(false);
//   const [maxVisible, setMaxVisible] = useState(3);

//   useEffect(() => {
//     const updateMaxVisible = () => {
//       if (window.innerWidth < 768) {
//         setMaxVisible(1);
//       } else {
//         setMaxVisible(3);
//       }
//     };

//     updateMaxVisible();
//     window.addEventListener("resize", updateMaxVisible);
//     return () => window.removeEventListener("resize", updateMaxVisible);
//   }, []);

//   const visibleReviews = showAll
//     ? customerReviews
//     : customerReviews.slice(0, maxVisible);

//   const {
//     handleUpdateQuantity,
//     handleRemoveFromCart,
//     handleIncrementQuantity,
//     handleDecrementQuantity,
//   } = useCartActions();

//   const [couponCode, setCouponCode] = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [mounted, setMounted] = useState(false);

//   // Shipping calculation
//   const shippingThreshold = 4900; // $49.00 in cents
//   const shippingCost = cartTotal >= shippingThreshold ? 0 : 1900; // $19.00
//   const remainingForFreeShipping = Math.max(0, shippingThreshold - cartTotal);

//   // Mock coupon data
//   const availableCoupons = [
//     {
//       code: "GIFT",
//       discount: 1000,
//       description: "$10.00 Discount",
//       expiry: "Never expire",
//     },
//     {
//       code: "NS30",
//       discount: 0.3,
//       description: "30% Discount",
//       expiry: "Valid until 03/31/2030",
//       isPercentage: true,
//     },
//   ];

//   useEffect(() => {
//     setMounted(true);
//     dispatch(loadCartFromStorage());
//   }, [dispatch]);

//   const handleApplyCoupon = () => {
//     const coupon = availableCoupons.find(
//       (c) => c.code.toLowerCase() === couponCode.toLowerCase()
//     );
//     if (coupon) {
//       setAppliedCoupon(coupon);
//       setCouponCode("");
//     }
//   };

//   const calculateDiscount = () => {
//     if (!appliedCoupon) return 0;
//     if (appliedCoupon.isPercentage) {
//       return Math.round(cartTotal * appliedCoupon.discount);
//     }
//     return appliedCoupon.discount;
//   };

//   const discount = calculateDiscount();
//   const finalTotal = cartTotal + shippingCost - discount;
//   const [wishlist, setWishlist] = useState(new Set());
//   const handleWishlistToggle = (id) => {
//     setWishlist((prev) => {
//       const next = new Set(prev);
//       next.has(id) ? next.delete(id) : next.add(id);
//       return next;
//     });
//   };

//   if (!mounted) {
//     return (
//       <div className="py-8 w-10/12 mx-auto">
//         <div className="animate-pulse">
//           <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             <div className="lg:col-span-2 space-y-4">
//               {[1, 2, 3].map((i) => (
//                 <div key={i} className="h-32 bg-gray-200 rounded"></div>
//               ))}
//             </div>
//             <div className="h-96 bg-gray-200 rounded"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const getDiscountedPrice = (item ) => {
//     const [currProductDiscount] = cartItems.map(p => p.quantity_discounts.findIndex(d => d.id === item.discounted_id));
//     return item.quantity_discounts[currProductDiscount].per_unit_price;
//   }

//   console.log(cartItems);

//   return (
//     <div className="pb-8  poppins">
//       {/* Progress Steps */}
//       <div className="mt-5 md:mt-0 flex items-center md:justify-baseline justify-around bg-white md:bg-gray-100 w-full mb-5 border-b">
//         <div className="overflow-x-auto no-scrollbar overflow-hidden">
//           <Step></Step>
//         </div>
//       </div>

//       <div className="md:w-10/12 w-11/12 mx-auto">
//         {cartItems.length === 0 ? (
//           <div className="text-center py-16">
//             <ShoppingCart className="h-20 w-20 mx-auto text-gray-500 mb-4" />
//             <h2 className="text-2xl font-bold text-gray-600 mb-2">
//               Your cart is empty
//             </h2>
//             <p className="text-gray-500 mb-6">
//               Add some products to get started
//             </p>

//             <Link
//               href="/"
//               className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] font-medium cursor-pointer rounded-full px-10 flex justify-center items-center text-white py-2 text-sm gap-2 text-center w-3/12 mx-auto"
//             >
//               Continue Shopping
//               <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>
//         ) : (
//           <>
//             {/* Urgency Banner */}
//             {remainingForFreeShipping > 0 && (
//               <div className="mb-6 flex flex-col md:flex-row items-center gap-3 justify-center">
//                 <div className="flex items-center gap-2">
//                   <span className="text-gray-800 font-medium text-center md:text-start text-sm md:text-base">
//                     🔥Hurry up! these product are limited, checkout within
//                   </span>
//                 </div>
//                 <div className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-full text-xs text-white px-2 py-1 font-medium flex items-center gap-1">
//                   <Clock className="h-3.5 w-3.5 text-white" />
//                   5m:27s
//                 </div>
//               </div>
//             )}

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//               {/* Cart Items */}
//               <div className="lg:col-span-2">
//                 <div className="bg-white rounded-sm shadow-xs border border-gray-200">
//                   {/* Desktop Cart Header - Hidden on mobile */}
//                   <div className="hidden md:grid grid-cols-12 gap-4 pt-4 px-4 border-b bg-gray-100 font-semibold text-sm">
//                     <div className="col-span-5">Product</div>
//                     <div className="col-span-2 text-center">Price</div>
//                     <div className="col-span-2 text-center">Quantity</div>
//                     <div className="col-span-2 text-center">Subtotal</div>
//                     <div className="col-span-2 text-center"></div>
//                   </div>

//                   {/* Mobile Header */}
//                   <div className="md:hidden p-4 border-b bg-gray-50">
//                     <h2 className="font-semibold text-lg">Shopping Cart</h2>
//                     <p className="text-sm text-gray-600">
//                       {cartItems.length} items
//                     </p>
//                   </div>

//                   {/* Cart Items */}
//                   <div className="divide-y">
//                     {cartItems.map((item, idx) => (
//                       <div key={idx}>
//                         {/* Desktop Layout */}
//                         <div className="hidden md:grid grid-cols-13 gap-4 p-4 items-center">
//                           {/* Product Info */}
//                           <div className="col-span-6 flex items-center gap-3">
//                             <div className="relative w-14 h-14 bg-gray-100 rounded-sm overflow-hidden">
//                               {(item?.product_item_id &&
//                                 item.items_values.find(
//                                   (v) => v.id === item.product_item_id
//                                 )?.images?.[0]) ||
//                               item?.images?.[0] ? (
//                                 <Image
//                                   src={
//                                     item?.product_item_id
//                                       ? item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         )?.images?.[0]
//                                       : item?.images?.[0] || "/placeholder.svg"
//                                   }
//                                   alt={item?.name || "Product image"}
//                                   height={60}
//                                   width={60}
//                                   className="object-contain rounded-xl"
//                                 />
//                               ) : null}
//                             </div>
//                             <div>
//                               <h3 className="font-medium text-gray-900 line-clamp-1">
//                                 {item.name}
//                               </h3>
//                               {item.product_item_id && (
//                                 <p className="text-sm text-gray-500">
//                                   Color:{" "}
//                                   {item.attributes.Color &&
//                                     item.attributes.Color.find(
//                                       (vrnt) =>
//                                         vrnt.id ===
//                                         item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         ).attributes.Color
//                                     ).name}
//                                 </p>
//                               )}
//                               {item.product_item_id && (
//                                 <p className="text-sm text-gray-500">
//                                   Storage:{" "}
//                                   {item.attributes.Storage &&
//                                     item.attributes.Storage.find(
//                                       (vrnt) =>
//                                         vrnt.id ===
//                                         item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         ).attributes.Storage
//                                     ).name}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                           {/* Price */}
//                           <div className="col-span-2 text-center">
//                             <span className="font-semibold text-sm">
//                               {formatPrice(
//                                 item.discounted_id ? 
//                                 getDiscountedPrice(item)
//                                 :item.discount
//                                   ? item.discount_type === "amount"
//                                     ? item.retails_price - item.discount
//                                     : item.retails_price -
//                                       (item.retails_price * item.discount) / 100
//                                   : item.retails_price
//                               )}
//                             </span>
//                           </div>
//                           {/* Quantity */}
//                           <div className="col-span-2 flex items-center justify-center">
//                             <div className="flex items-center border rounded-sm">
//                               <Button
//                                 variant="ghost"
//                                 size="icon"
//                                 className="h-8 w-8 cursor-pointer"
//                                 onClick={() => handleDecrementQuantity(item.id)}
//                                 disabled={
//                                   item.quantity <= 1 || item.product_item_id
//                                 }
//                               >
//                                 <Minus className="h-3 w-3" />
//                               </Button>
//                               <span className="w-10 text-center text-sm font-medium">
//                                 {item.quantity}
//                               </span>
//                               <Button
//                                 variant="ghost"
//                                 size="icon"
//                                 disabled={
//                                   item.current_stock <= item.quantity ||
//                                   item.product_item_id
//                                 }
//                                 className="h-8 w-8 cursor-pointer"
//                                 onClick={() => handleIncrementQuantity(item.id)}
//                               >
//                                 <Plus className="h-3 w-3" />
//                               </Button>
//                             </div>
//                           </div>
//                           {/* Subtotal */}
//                           <div className="col-span-2 text-center">
//                             <span className="font-bold text-gray-800">
//                               {formatPrice(
//                                 (item.discounted_id ? 
//                                   getDiscountedPrice(item)
//                                   :item.discount
//                                   ? item.discount_type === "amount"
//                                     ? item.retails_price - item.discount
//                                     : item.retails_price -
//                                       (item.retails_price * item.discount) / 100
//                                   : item.retails_price) * item.quantity
//                               )}
//                             </span>
//                           </div>

//                           {/* Remove Button */}
//                           <div className="col-span-1">
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               className="h-6 w-6 text-gray-400 cursor-pointer hover:rotate-90 hover:text-red-500"
//                               onClick={() =>
//                                 handleRemoveFromCart(
//                                   item.product_item_id
//                                     ? item.product_item_id
//                                     : item.id
//                                 )
//                               }
//                             >
//                               <X className="h-4 w-4" />
//                             </Button>
//                           </div>
//                         </div>

//                         {/* Mobile Layout */}
//                         <div className="md:hidden p-4 space-y-4">
//                           <div className="flex gap-4">
//                             {/* Product Image */}
//                             <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
//                               {(item?.product_item_id &&
//                                 item.items_values.find(
//                                   (v) => v.id === item.product_item_id
//                                 )?.images?.[0]) ||
//                               item?.images?.[0] ? (
//                                 <Image
//                                   src={
//                                     item?.product_item_id
//                                       ? item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         )?.images?.[0]
//                                       : item?.images?.[0] || "/placeholder.svg"
//                                   }
//                                   alt={item?.name || "Product image"}
//                                   height={60}
//                                   width={60}
//                                   className="object-contain rounded-xl"
//                                 />
//                               ) : null}
//                             </div>

//                             {/* Product Info */}
//                             <div className="flex-1 min-w-0">
//                               <div className="flex justify-between items-start mb-2">
//                                 <h3 className="font-medium text-gray-900 text-sm leading-tight pr-2">
//                                   {item.name}
//                                 </h3>
//                                 <Button
//                                   variant="ghost"
//                                   size="icon"
//                                   className="h-8 w-8 text-gray-400 cursor-pointer hover:text-red-500 flex-shrink-0"
//                                   onClick={() => handleRemoveFromCart(item.id)}
//                                 >
//                                   <X className="h-4 w-4" />
//                                 </Button>
//                               </div>
//                               {/* <p className="text-sm text-gray-500 mb-3">
//                                 Color: Yellow
//                               </p> */}

//                               {/* Price and Quantity Row */}
//                               <div className="flex items-center justify-between">
//                                 <div className="text-left">
//                                   <div className="text-sm text-gray-600">
//                                     Price
//                                   </div>
//                                   <div className="font-semibold">
//                                     {formatPrice(
//                                       item.discount
//                                         ? item.discount_type === "amount"
//                                           ? item.retails_price - item.discount
//                                           : item.retails_price -
//                                             (item.retails_price *
//                                               item.discount) /
//                                               100
//                                         : item.retails_price
//                                     )}
//                                   </div>
//                                 </div>

//                                 {/* Quantity Controls */}
//                                 <div className="flex items-center border rounded-sm">
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     className="h-9 w-9 cursor-pointer"
//                                     onClick={() =>
//                                       handleDecrementQuantity(item.id)
//                                     }
//                                     disabled={item.quantity <= 1}
//                                   >
//                                     <Minus className="h-4 w-4" />
//                                   </Button>
//                                   <span className="w-12 text-center text-sm font-medium">
//                                     {item.quantity}
//                                   </span>
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     disabled={
//                                       item.current_stock <= item.quantity
//                                     }
//                                     className="h-9 w-9 cursor-pointer"
//                                     onClick={() =>
//                                       handleIncrementQuantity(item.id)
//                                     }
//                                   >
//                                     <Plus className="h-4 w-4" />
//                                   </Button>
//                                 </div>
//                               </div>

//                               {/* Subtotal */}
//                               <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
//                                 <span className="text-sm text-gray-600">
//                                   Subtotal
//                                 </span>
//                                 <span className="font-bold text-gray-800">
//                                   {formatPrice(
//                                     (item.discount
//                                       ? item.discount_type === "amount"
//                                         ? item.retails_price - item.discount
//                                         : item.retails_price -
//                                           (item.retails_price * item.discount) /
//                                             100
//                                       : item.retails_price) * item.quantity
//                                   )}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Free Shipping Progress */}
//                   {remainingForFreeShipping > 0 && (
//                     <div className="p-4 border-t bg-blue-50">
//                       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
//                         <span className="text-sm font-medium">
//                           Spend{" "}
//                           <span className="font-bold">
//                             {formatPrice(remainingForFreeShipping)}
//                           </span>{" "}
//                           more to reach{" "}
//                           <span className="font-bold">FREE SHIPPING!</span>
//                         </span>
//                         <Link
//                           href="/products"
//                           className="text-sm text-blue-600 hover:underline self-start sm:self-auto"
//                         >
//                           Continue Shopping
//                         </Link>
//                       </div>
//                       <div className="w-full bg-gray-200 rounded-full h-2">
//                         <div
//                           className="bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] h-2 rounded-full transition-all relative duration-300"
//                           style={{
//                             width: `${Math.min(
//                               100,
//                               (cartTotal / shippingThreshold) * 100
//                             )}%`,
//                           }}
//                         >
//                           <div className="absolute rounded-full text-[9px] font-semibold bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white w-6.5 h-6.5 p-1.5 right-0 -top-2">
//                             {Math.round((cartTotal / shippingThreshold) * 100)}%
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <div className="hidden md:block">
//                   {/* Customer Reviews */}
//                   <Card className="mt-8 rounded-sm shadow-xs border border-gray-200">
//                     <CardHeader>
//                       <CardTitle className="text-xl">
//                         Reviews From Customers
//                       </CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                         {visibleReviews.map((review) => (
//                           <div
//                             key={review.id}
//                             className="flex flex-col justify-between min-h-36 p-4 rounded-md border border-gray-100"
//                           >
//                             {/* Comment */}
//                             <p className="text-sm text-gray-600 mb-4">
//                               {review.comment}
//                             </p>

//                             {/* Bottom Section */}
//                             <div className="mt-auto space-y-2">
//                               {/* Star Rating */}
//                               <div className="flex items-center gap-1">
//                                 {Array.from({ length: 5 }).map((_, i) => (
//                                   <Star
//                                     key={i}
//                                     className={`h-4 w-4 ${
//                                       i < review.rating
//                                         ? "fill-yellow-400 text-yellow-400"
//                                         : "text-gray-300"
//                                     }`}
//                                   />
//                                 ))}
//                               </div>

//                               {/* Avatar + Name */}
//                               <div className="flex items-center gap-2">
//                                 <Image
//                                   src={review.avatar || "/placeholder.svg"}
//                                   alt={review.name}
//                                   width={30}
//                                   height={30}
//                                   className="rounded-full"
//                                 />
//                                 <span className="text-sm font-medium">
//                                   {review.name}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>

//                       {/* Toggle Button */}
//                       {customerReviews.length > maxVisible && (
//                         <div className="text-center mt-2">
//                           <button
//                             onClick={() => setShowAll(!showAll)}
//                             className="text-blue-600 hover:underline text-sm font-medium"
//                           >
//                             {showAll ? "See Less" : "See More"}
//                           </button>
//                         </div>
//                       )}
//                     </CardContent>
//                   </Card>
//                 </div>
//               </div>

//               {/* Cart Summary */}
//               <div className="space-y-5">
//                 <Card className="sticky top-20 shadow-xs border border-gray-200 rounded-sm">
//                   <CardHeader>
//                     <CardTitle className="text-xl">Cart Totals</CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-4 md:space-y-2.5">
//                     <div className="flex justify-between">
//                       <span>Subtotal</span>
//                       <span className="font-semibold">
//                         {formatPrice(cartTotal)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between">
//                       <span>Shipping</span>
//                       <div className="text-right">
//                         <div className="font-semibold">
//                           {shippingCost === 0 ? (
//                             <span className="text-green-600">Free!</span>
//                           ) : (
//                             formatPrice(shippingCost)
//                           )}
//                         </div>
//                         <div className="text-xs text-gray-500 mt-1">
//                           Shipping to: Rampura, Banasree, Dhaka.
//                         </div>
//                         <button className="text-xs text-blue-600 hover:underline cursor-pointer">
//                           Change address
//                         </button>
//                       </div>
//                     </div>

//                     <Separator />

//                     {/* Coupon Section */}
//                     <div>
//                       <div className="flex items-center gap-2 mb-3">
//                         <span className="text-sm flex items-center gap-1">
//                           <Tag size={15}></Tag> Have a coupon code?
//                         </span>
//                         <button className="text-sm text-red-600 hover:underline">
//                           Close
//                         </button>
//                       </div>
//                       <div className="flex gap-2 mb-3">
//                         <Input
//                           placeholder="Coupon code"
//                           value={couponCode}
//                           onChange={(e) => setCouponCode(e.target.value)}
//                           className="flex-1 rounded-l-full border border-blue-600 focus:ring-1 focus:ring-blue-700"
//                         />
//                         <button
//                           onClick={handleApplyCoupon}
//                           className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:bg-red-600 rounded-r-full text-xs font-medium cursor-pointer text-white px-4"
//                         >
//                           Apply
//                         </button>
//                       </div>

//                       {/* Available Coupons */}
//                       <div className="space-y-2">
//                         <div className="text-sm font-medium">
//                           Available Coupon:
//                         </div>
//                         <div className="flex gap-4">
//                           {availableCoupons.map((coupon) => (
//                             <div
//                               key={coupon.code}
//                               className="border rounded-sm cursor-pointer p-3 flex-1"
//                             >
//                               <div className="flex items-center gap-2 mb-1">
//                                 <input
//                                   type="radio"
//                                   name="coupon"
//                                   checked={appliedCoupon?.code === coupon.code}
//                                   onChange={() => setAppliedCoupon(coupon)}
//                                 />
//                                 <span className="font-bold text-sm">
//                                   {coupon.description}
//                                 </span>
//                               </div>
//                               <div className="text-xs text-gray-500 mb-1">
//                                 {coupon.code}
//                               </div>
//                               <div className="text-xs text-gray-400">
//                                 {coupon.expiry}
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>

//                     {appliedCoupon && (
//                       <div className="flex justify-between text-green-600 text-sm font-semibold">
//                         <span>Discount ({appliedCoupon.code})</span>
//                         <span>-{formatPrice(discount)}</span>
//                       </div>
//                     )}

//                     <Separator />

//                     <div className="flex justify-between text-lg font-bold">
//                       <span>Total:</span>
//                       <span className="text-gray-800">
//                         {formatPrice(finalTotal)}
//                       </span>
//                     </div>

//                     <Link href="/checkout">
//                       <Button className="rounded-full w-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-3 cursor-pointer hover:scale-105">
//                         Proceed to checkout
//                         <ArrowRight></ArrowRight>
//                       </Button>
//                     </Link>

//                     {/* Payment Icons */}
//                     {/* <div className="flex items-center justify-center gap-2 pt-4">
//                     <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center">
//                       <span className="text-white text-xs font-bold">VISA</span>
//                     </div>
//                     <div className="w-8 h-6 bg-blue-500 rounded flex items-center justify-center">
//                       <span className="text-white text-xs">P</span>
//                     </div>
//                     <div className="w-8 h-6 bg-red-500 rounded"></div>
//                     <div className="w-8 h-6 bg-orange-500 rounded flex items-center justify-center">
//                       <span className="text-white text-xs">a</span>
//                     </div>
//                     <Apple className="w-6 h-6" />
//                   </div> */}
//                   </CardContent>
//                 </Card>
//               </div>

//               <div className="md:hidden block">
//                 {/* Customer Reviews */}
//                 <Card className="rounded-sm shadow-xs border border-gray-200">
//                   <CardHeader>
//                     <CardTitle className="text-xl">
//                       Reviews From Customers
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                       {visibleReviews.map((review) => (
//                         <div
//                           key={review.id}
//                           className="flex flex-col justify-between min-h-36 p-4 rounded-md border border-gray-100"
//                         >
//                           {/* Comment */}
//                           <p className="text-sm text-gray-600 mb-4">
//                             {review.comment}
//                           </p>

//                           {/* Bottom Section */}
//                           <div className="mt-auto space-y-2">
//                             {/* Star Rating */}
//                             <div className="flex items-center gap-1">
//                               {Array.from({ length: 5 }).map((_, i) => (
//                                 <Star
//                                   key={i}
//                                   className={`h-4 w-4 ${
//                                     i < review.rating
//                                       ? "fill-yellow-400 text-yellow-400"
//                                       : "text-gray-300"
//                                   }`}
//                                 />
//                               ))}
//                             </div>

//                             {/* Avatar + Name */}
//                             <div className="flex items-center gap-2">
//                               <Image
//                                 src={review.avatar || "/placeholder.svg"}
//                                 alt={review.name}
//                                 width={30}
//                                 height={30}
//                                 className="rounded-full"
//                               />
//                               <span className="text-sm font-medium">
//                                 {review.name}
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Toggle Button */}
//                     {customerReviews.length > maxVisible && (
//                       <div className="text-center mt-2">
//                         <button
//                           onClick={() => setShowAll(!showAll)}
//                           className="text-blue-600 hover:underline text-sm font-medium"
//                         >
//                           {showAll ? "See Less" : "See More"}
//                         </button>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               </div>
//             </div>

//             {/* You may be interested in */}
//             <div className="mt-12 md:block hidden">
//               <h2 className="md:text-2xl text-xl font-bold text-center md:mb-8 mb-5">
//                 You may be interested in...
//               </h2>
//               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//                 {recommendedProducts.map((product) => (
//                   <ProductCard
//                     key={product.id}
//                     product={{
//                       ...product,
//                       title: product.name,
//                     }}
//                     isWishlisted={wishlist.has(product.id)}
//                     onWishlistToggle={handleWishlistToggle}
//                   />
//                 ))}
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { useCartActions } from "@/hooks/useCartActions"
import { loadCartFromStorage } from "@/store/slices/cartSlice"
import { formatPrice } from "@/lib/utils"
import { X, Plus, Minus, ShoppingCart, ArrowRight, Clock, Tag } from "lucide-react"
import ProductCard from "@/components/ProductCard"
import Step from "@/components/Step"
import { noImage } from "@/app/(products)/products/[id]/layout"
import axios from "axios"
import { useSession } from "next-auth/react"

// Declare variables here
const customerReviews = [
  {
    id: 1,
    comment: "Great product!",
    rating: 5,
    name: "John Doe",
    avatar: "https://www.outletexpense.xyz/uploads/243-MD-Akter-Hossain/1762446134.jpg",
  },
  {
    id: 2,
    comment: "Good quality.",
    rating: 4,
    name: "Jane Smith",
    avatar: "https://www.outletexpense.xyz/uploads/243-MD-Akter-Hossain/1762446227.jpg",
  },
  {
    id: 3,
    comment: "Not as expected.",
    rating: 2,
    name: "Sam Johnson",
    avatar: "https://www.outletexpense.xyz/uploads/243-MD-Akter-Hossain/1762446227.jpg",
  },
]


const recommendedProducts = [
  { id: 1, name: "Product 1", images: ["/product1.jpg"] },
  { id: 2, name: "Product 2", images: ["/product2.jpg"] },
  { id: 3, name: "Product 3", images: ["/product3.jpg"] },
  { id: 4, name: "Product 4", images: ["/product4.jpg"] },
  { id: 5, name: "Product 5", images: ["/product5.jpg"] },
]

export default function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartTotal = useAppSelector((state) => state.cart.total)
  const cartItemCount = useAppSelector((state) => state.cart.itemCount)
  const [showAll, setShowAll] = useState(false)
  const [maxVisible, setMaxVisible] = useState(3)

  useEffect(() => {
    const updateMaxVisible = () => {
      if (window.innerWidth < 768) {
        setMaxVisible(1)
      } else {
        setMaxVisible(3)
      }
    }

    updateMaxVisible()
    window.addEventListener("resize", updateMaxVisible)
    return () => window.removeEventListener("resize", updateMaxVisible)
  }, [])

  const visibleReviews = showAll ? customerReviews : customerReviews.slice(0, maxVisible)

  const { handleIncrementQuantity, handleDecrementQuantity, handleRemoveFromCart } = useCartActions()

  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [mounted, setMounted] = useState(false)

  const shippingThreshold = 4900 // $49.00 in cents
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 70 // $0.70
  const remainingForFreeShipping = Math.max(0, shippingThreshold - cartTotal)

  const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
  
    console.log('coupons---',coupons);
  
       const { data: session } = useSession();

       console.log(session);
  
  
    useEffect(() => {
      const fetchCoupons = async () => {
        try {
          const res = await axios.get(
            `${process.env.NEXT_PUBLIC_API}/public/get-customer-coupon/14881`
          );
  
          console.log(res.data);
          if (res.data.success) {
            setCoupons(res.data.data);
          }
        } catch (error) {
          console.error("Error fetching coupons:", error);
        } finally {
          setLoading(false);
        }
      };
  
      fetchCoupons();
    }, []);
  

  useEffect(() => {
    setMounted(true)
    dispatch(loadCartFromStorage())
  }, [dispatch])

  const handleApplyCoupon = () => {
  const selectedCoupon = coupons.find(
    (c) => c.coupon_code.toLowerCase() === couponCode.toLowerCase()
  );

  if (selectedCoupon) {
    // check if coupon is still valid and order total meets limit
    if (selectedCoupon.is_expired) {
      alert("This coupon has expired.");
      return;
    }

    if (
      cartTotal < parseFloat(selectedCoupon.minimum_order_amount)
    ) {
      alert(
        `Minimum order amount should be ${selectedCoupon.minimum_order_amount} to use this coupon.`
      );
      return;
    }

    setAppliedCoupon(selectedCoupon);
    setCouponCode("");
  } else {
    alert("Invalid coupon code!");
  }
};

// calculate discount based on coupon type
const calculateDiscount = () => {
  if (!appliedCoupon) return 0;

  const discountValue = parseFloat(appliedCoupon.amount);

  if (appliedCoupon.coupon_amount_type === "percentage") {
    // For percentage, divide by 100 and apply to cart total
    return Math.round(cartTotal * (discountValue / 100));
  }

  // For fixed discount
  return discountValue;
};


  const getDiscountedPrice = (item) => {
    const [currProductDiscount] = cartItems.map((p) =>
      p.quantity_discounts.findIndex((d) => d.id === item.discounted_id),
    )
    return item.quantity_discounts[currProductDiscount].per_unit_price
  }

  const subtotal = cartItems.reduce((sum, item) => {
    if (item.discounted_id && !item.bundle_id) {
      return sum + getDiscountedPrice(item) * item.quantity
    } else {
      if (item.product) {
        if (item?.discount_type === "percentage") {
          return (
            sum +
            (item.product.retails_price -
              ((item.product.retails_price * Number.parseInt(item.discount_value)) / 100) * item.quantity)
          )
        } else {
          return sum + (item.product.retails_price - Number.parseInt(item.discount_value) * item.quantity)
        }
      }
      if (item.product_item) {
        if (item?.discount_type === "percentage") {
          return (
            sum +
            (Number.parseInt(item.product_item.sell_price) -
              ((Number.parseInt(item.product_item.sell_price) * Number.parseInt(item.discount_value)) / 100) *
                item.quantity)
          )
        }
        return (
          sum + (Number.parseInt(item.product_item.sell_price) - Number.parseInt(item.discount_value) * item.quantity)
        )
      }
      return sum + item.retails_price * item.quantity
    }
  }, 0)

  const discount = calculateDiscount()
  const total = subtotal + shippingCost - discount
  const finalTotal = total

  const [wishlist, setWishlist] = useState(new Set())
  const handleWishlistToggle = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  if (!mounted) {
    return (
      <div className="py-8 w-10/12 mx-auto">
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

  console.log(cartItems)

  return (
    <div className="pb-8  poppins">
      {/* Progress Steps */}
      <div className="mt-5 md:mt-0 flex items-center md:justify-baseline justify-around bg-white md:bg-gray-100 w-full mb-5 border-b">
        <div className="overflow-x-auto no-scrollbar overflow-hidden">
          <Step></Step>
        </div>
      </div>

      <div className="md:w-10/12 w-11/12 mx-auto">
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="h-20 w-20 mx-auto text-gray-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add some products to get started</p>

            <Link
              href="/"
              className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] font-medium cursor-pointer rounded-full px-10 flex justify-center items-center text-white py-2 text-sm gap-2 text-center w-3/12 mx-auto"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Urgency Banner */}
            {remainingForFreeShipping > 0 && (
              <div className="mb-6 flex flex-col md:flex-row items-center gap-3 justify-center">
                <div className="flex items-center gap-2">
                  <span className="text-gray-800 font-medium text-center md:text-start text-sm md:text-base">
                    🔥Hurry up! these product are limited, checkout within
                  </span>
                </div>
                <div className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-full text-xs text-white px-2 py-1 font-medium flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-white" />
                  5m:27s
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-sm shadow-xs border border-gray-200">
                  {/* Desktop Cart Header - Hidden on mobile */}
                  <div className="hidden md:grid grid-cols-12 gap-4 pt-4 px-4 border-b bg-gray-100 font-semibold text-sm">
                    <div className="col-span-5">Product</div>
                    <div className="col-span-2 text-center">Price</div>
                    <div className="col-span-2 text-center">Quantity</div>
                    <div className="col-span-2 text-center">Subtotal</div>
                    <div className="col-span-2 text-center"></div>
                  </div>

                  {/* Mobile Header */}
                  <div className="md:hidden p-4 border-b bg-gray-50">
                    <h2 className="font-semibold text-lg">Shopping Cart</h2>
                    <p className="text-sm text-gray-600">{cartItems.length} items</p>
                  </div>

                  {/* Cart Items */}
                  <div className="divide-y">
                    {cartItems.map((item, idx) => (
                      <div key={idx}>
                        {/* Desktop Layout */}
                        <div className="hidden md:grid grid-cols-13 gap-4 p-4 items-center">
                          {/* Product Info */}
                          <div className="col-span-6 flex items-center gap-3">
                            <div className="relative w-14 h-14 bg-gray-100 rounded-sm overflow-hidden">
                              {(() => {
                                const itemValueImage =
                                  item?.product_item_id &&
                                  !item?.bundle_id &&
                                  item.items_values?.find((v) => v.id === item.product_item_id)?.images?.[0]
                                const productItemImage = item?.product_item?.images?.[0]
                                const itemImage = item?.images?.[0]
                                const productImage = item?.product?.image_paths?.[0]

                                const imageUrl =
                                  itemValueImage || productItemImage || itemImage || productImage || noImage

                                return (
                                  <Image
                                    src={imageUrl || "/placeholder.svg"}
                                    alt={item?.name || "Product image"}
                                    height={60}
                                    width={60}
                                    className="object-contain rounded-xl"
                                  />
                                )
                              })()}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900 line-clamp-1">
                                {item.name || item.product_item.product.name}
                              </h3>
                              {item.product_item_id && (
                                <p className="text-sm text-gray-500">
                                  Color:{" "}
                                  {item.attributes?.Color
                                    ? (() => {
                                        const colorId = item.items_values?.find((v) => v.id === item.product_item_id)
                                          ?.attributes?.Color
                                        const colorName = item.attributes.Color.find(
                                          (vrnt) => vrnt.id === colorId,
                                        )?.name
                                        return colorName || "Not specified"
                                      })()
                                    : "No color available"}
                                </p>
                              )}
                              {item.product_item_id && (
                                <p className="text-sm text-gray-500">
                                  Storage:{" "}
                                  {item.attributes?.Storage
                                    ? (() => {
                                        const storageId = item.items_values?.find((v) => v.id === item.product_item_id)
                                          ?.attributes?.Storage
                                        const storageName = item.attributes.Storage.find(
                                          (vrnt) => vrnt.id === storageId,
                                        )?.name
                                        return storageName || "Not specified"
                                      })()
                                    : "No storage available"}
                                </p>
                              )}
                            </div>
                          </div>
                          {/* Price */}
                          <div className="col-span-2 text-center">
                            <span className="font-semibold text-sm">
                              {formatPrice(
                                item.discounted_id && !item.bundle_id
                                  ? getDiscountedPrice(item)
                                  : item.product
                                    ? item?.discount_type === "percentage"
                                      ? item.product.retails_price -
                                        (item.product.retails_price * Number.parseInt(item.discount_value)) / 100
                                      : item.product.retails_price - Number.parseInt(item.discount_value)
                                    : item.product_item
                                      ? item?.discount_type === "percentage"
                                        ? Number.parseInt(item.product_item.sell_price) -
                                          (Number.parseInt(item.product_item.sell_price) *
                                            Number.parseInt(item.discount_value)) /
                                            100
                                        : Number.parseInt(item.product_item.sell_price) -
                                          Number.parseInt(item.discount_value)
                                      : item.discount
                                        ? item.discount_type === "amount"
                                          ? item.retails_price - item.discount
                                          : item.retails_price - (item.retails_price * item.discount) / 100
                                        : item.retails_price,
                              )}
                            </span>
                          </div>
                          {/* Quantity - Updated conditions to match cart modal */}
                          <div className="col-span-2 flex items-center justify-center">
                            <div className="flex items-center border rounded-full">
                              <Button
                                variant="ghost"
                                size="icon"
                                className={`h-8 w-8 cursor-pointer rounded-full ${
                                  item.quantity <= 1 ? "bg-gray-100 text-gray-400" : "bg-slate-100"
                                }`}
                                onClick={() => handleDecrementQuantity(item?.id)}
                                disabled={item.quantity <= 1 || item.bundle_id}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                disabled={item.current_stock <= item.quantity || item.bundle_id}
                                className={`h-8 w-8 cursor-pointer rounded-full ${
                                  item.quantity >= item.current_stock ? "bg-gray-100 text-gray-400" : "bg-slate-100"
                                }`}
                                onClick={() => handleIncrementQuantity(item.id)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          {/* Subtotal */}
                          <div className="col-span-2 text-center">
                            <span className="font-bold text-gray-800">
                              {formatPrice(
                                item.product
                                  ? item?.discount_type === "percentage"
                                    ? item.product.retails_price -
                                      ((item.product.retails_price * Number.parseInt(item.discount_value)) / 100) *
                                        item.quantity
                                    : item.product.retails_price - Number.parseInt(item.discount_value) * item.quantity
                                  : item.product_item
                                    ? item?.discount_type === "percentage"
                                      ? Number.parseInt(item.product_item.sell_price) -
                                        ((Number.parseInt(item.product_item.sell_price) *
                                          Number.parseInt(item.discount_value)) /
                                          100) *
                                          item.quantity
                                      : Number.parseInt(item.product_item.sell_price) -
                                        Number.parseInt(item.discount_value) * item.quantity
                                    : item.discounted_id
                                      ? getDiscountedPrice(item) * item.quantity
                                      : item.retails_price * item.quantity,
                              )}
                            </span>
                          </div>

                          {/* Remove Button */}
                          <div className="col-span-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-gray-400 cursor-pointer hover:rotate-90 hover:text-red-500"
                              onClick={() =>
                                handleRemoveFromCart(item.product_item_id ? item.product_item_id : item.id)
                              }
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Mobile Layout */}
                        <div className="md:hidden p-4 space-y-4">
                          <div className="flex gap-4">
                            {/* Product Image */}
                            <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                              {(() => {
                                const itemValueImage =
                                  item?.product_item_id &&
                                  !item?.bundle_id &&
                                  item.items_values?.find((v) => v.id === item.product_item_id)?.images?.[0]
                                const productItemImage = item?.product_item?.images?.[0]
                                const itemImage = item?.images?.[0]
                                const productImage = item?.product?.image_paths?.[0]

                                const imageUrl =
                                  itemValueImage || productItemImage || itemImage || productImage || noImage

                                return (
                                  <Image
                                    src={imageUrl || "/placeholder.svg"}
                                    alt={item?.name || "Product image"}
                                    height={60}
                                    width={60}
                                    className="object-contain rounded-xl"
                                  />
                                )
                              })()}
                            </div>

                            {/* Product Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="font-medium text-gray-900 text-sm leading-tight pr-2">{item.name}</h3>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-gray-400 cursor-pointer hover:text-red-500 flex-shrink-0"
                                  onClick={() => handleRemoveFromCart(item.id)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>

                              {/* Price and Quantity Row */}
                              <div className="flex items-center justify-between">
                                <div className="text-left">
                                  <div className="text-sm text-gray-600">Price</div>
                                  <div className="font-semibold">
                                    {formatPrice(
                                      item.discounted_id && !item.bundle_id
                                        ? getDiscountedPrice(item)
                                        : item.product
                                          ? item?.discount_type === "percentage"
                                            ? item.product.retails_price -
                                              (item.product.retails_price * Number.parseInt(item.discount_value)) / 100
                                            : item.product.retails_price - Number.parseInt(item.discount_value)
                                          : item.product_item
                                            ? item?.discount_type === "percentage"
                                              ? Number.parseInt(item.product_item.sell_price) -
                                                (Number.parseInt(item.product_item.sell_price) *
                                                  Number.parseInt(item.discount_value)) /
                                                  100
                                              : Number.parseInt(item.product_item.sell_price) -
                                                Number.parseInt(item.discount_value)
                                            : item.discount
                                              ? item.discount_type === "amount"
                                                ? item.retails_price - item.discount
                                                : item.retails_price - (item.retails_price * item.discount) / 100
                                              : item.retails_price,
                                    )}
                                  </div>
                                </div>

                                {/* Quantity Controls - Updated conditions to match cart modal */}
                                <div className="flex items-center border rounded-sm">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-9 w-9 cursor-pointer"
                                    onClick={() => handleDecrementQuantity(item.id)}
                                    disabled={item.quantity <= 1 || item.bundle_id}
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    disabled={item.current_stock <= item.quantity || item.bundle_id}
                                    className="h-9 w-9 cursor-pointer"
                                    onClick={() => handleIncrementQuantity(item.id)}
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>

                              {/* Subtotal */}
                              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                                <span className="text-sm text-gray-600">Subtotal</span>
                                <span className="font-bold text-gray-800">
                                  {formatPrice(
                                    item.product
                                      ? item?.discount_type === "percentage"
                                        ? item.product.retails_price -
                                          ((item.product.retails_price * Number.parseInt(item.discount_value)) / 100) *
                                            item.quantity
                                        : item.product.retails_price -
                                          Number.parseInt(item.discount_value) * item.quantity
                                      : item.product_item
                                        ? item?.discount_type === "percentage"
                                          ? Number.parseInt(item.product_item.sell_price) -
                                            ((Number.parseInt(item.product_item.sell_price) *
                                              Number.parseInt(item.discount_value)) /
                                              100) *
                                              item.quantity
                                          : Number.parseInt(item.product_item.sell_price) -
                                            Number.parseInt(item.discount_value) * item.quantity
                                        : item.discounted_id
                                          ? getDiscountedPrice(item) * item.quantity
                                          : item.retails_price * item.quantity,
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Free Shipping Progress */}
                  {remainingForFreeShipping > 0 && (
                    <div className="p-4 border-t bg-blue-50">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                        <span className="text-sm font-medium">
                          Spend <span className="font-bold">{formatPrice(remainingForFreeShipping)}</span> more to reach{" "}
                          <span className="font-bold">FREE SHIPPING!</span>
                        </span>
                        <Link
                          href="/"
                          className="text-sm text-blue-600 hover:underline self-start sm:self-auto"
                        >
                          Continue Shopping
                        </Link>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] h-2 rounded-full transition-all relative duration-300"
                          style={{
                            width: `${Math.min(100, (cartTotal / shippingThreshold) * 100)}%`,
                          }}
                        >
                          <div className="absolute rounded-full text-[9px] font-semibold bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white w-6.5 h-6.5 p-1.5 right-0 -top-2">
                            {Math.round((cartTotal / shippingThreshold) * 100)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="hidden md:block"></div>
              </div>

              {/* Cart Summary */}
              <div className="space-y-5">
                <Card className="sticky top-20 shadow-xs border border-gray-200 rounded-sm">
                  <CardHeader>
                    <CardTitle className="text-xl">Cart Totals</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 md:space-y-2.5">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold">{formatPrice(subtotal)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <div className="text-right">
                        <div className="font-semibold">
                          {shippingCost === 0 ? (
                            <span className="text-green-600">Free!</span>
                          ) : (
                            formatPrice(shippingCost)
                          )}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Shipping to: Rampura, Banasree, Dhaka.</div>
                        <button className="text-xs text-blue-600 hover:underline cursor-pointer">Change address</button>
                      </div>
                    </div>

                    <Separator />

                    {/* Coupon Section */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm flex items-center gap-1">
                          <Tag size={15}></Tag> Have a coupon code?
                        </span>
                        <button className="text-sm text-red-600 hover:underline">Close</button>
                      </div>
                      <div className="flex gap-2 mb-3">
                        <Input
                          placeholder="Coupon code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 rounded-l-full border border-blue-600 focus:ring-1 focus:ring-blue-700"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:bg-red-600 rounded-r-full text-xs font-medium cursor-pointer text-white px-4"
                        >
                          Apply
                        </button>
                      </div>

                      {/* Available Coupons */}
                      <div className="space-y-2">
                        <div className="text-sm font-medium">Available Coupon:</div>
                        <div className="flex gap-4">
                          {coupons.map((coupon) => (
  <div
    key={coupon.coupon_id}
    className="border rounded-sm cursor-pointer p-3 flex-1"
  >
    <div className="flex items-center gap-2 mb-1">
      <input
        type="radio"
        name="coupon"
        className="cursor-pointer"
        checked={appliedCoupon?.coupon_code === coupon.coupon_code}
        onChange={() => setAppliedCoupon(coupon)}
      />
      <span className="font-bold text-sm">{coupon.coupon_code}</span>
    </div>
    <div className="text-xs text-gray-500 mb-1">
      {coupon.coupon_name}
    </div>
    <div className="text-xs text-gray-400">
      Exp: {new Date(coupon.expire_date)
  .toLocaleDateString("en-GB")
  .replace(/\//g, "-")}
    </div>
  </div>
))}
                        </div>
                      </div>
                    </div>

                    {appliedCoupon && (
  <div className="flex justify-between text-green-600 text-sm font-semibold">
    <span>Discount ({appliedCoupon.coupon_code})</span>
    <span className="text-red-500">-{formatPrice(calculateDiscount())}</span>
  </div>
)}
                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-gray-800">{formatPrice(finalTotal)}</span>
                    </div>

                    <Link href="/checkout">
                      <Button className="rounded-full w-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-3 cursor-pointer hover:scale-105">
                        Proceed to checkout
                        <ArrowRight></ArrowRight>
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="md:hidden block"></div>
            </div>

            {/* You may be interested in */}
            <div className="mt-12 md:block hidden">
              <h2 className="md:text-2xl text-xl font-bold text-center md:mb-8 mb-5">You may be interested in...</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {recommendedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      title: product.name,
                    }}
                    isWishlisted={wishlist.has(product.id)}
                    onWishlistToggle={handleWishlistToggle}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
