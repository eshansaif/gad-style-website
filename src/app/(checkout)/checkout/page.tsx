// "use client";
// import { useState, useEffect, useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Textarea } from "@/components/ui/textarea";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Separator } from "@/components/ui/separator";
// import { useAppSelector, useAppDispatch } from "@/store/hooks";
// import { loadCartFromStorage, clearCart } from "@/store/slices/cartSlice";
// import { formatPrice } from "@/lib/utils";
// import {
//   ArrowLeft,
//   CreditCard,
//   Truck,
//   MapPin,
//   Apple,
//   NotebookPen,
//   Tag,
//   Trash2,
//   Box,
//   ArrowRight,
//   ShoppingBag,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import Step from "@/components/Step";

// export default function CheckoutPage() {
//   const router = useRouter();
//   const dispatch = useAppDispatch();
//   const cartItems = useAppSelector((state) => state.cart.items);
//   const cartTotal = useAppSelector((state) => state.cart.total);
//   const cartItemCount = useAppSelector((state) => state.cart.itemCount);

//   const [mounted, setMounted] = useState(false);
//   const [currentStep, setCurrentStep] = useState("information");
//   const [shippingMethod, setShippingMethod] = useState("flat-rate");
//   const [paymentMethod, setPaymentMethod] = useState("cod");
//   const [couponCode, setCouponCode] = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);

//   // Form data
//   const [formData, setFormData] = useState({
//     fullName: "",
//     lastName: "",
//     country: "Bangladesh",
//     address: "",
//     phone: "",
//     email: "",
//     orderNotes: "",
//   });

//   // Shipping options
//   const shippingOptions = [
//     { id: "flat-rate", name: "Flat rate", price: 1900, description: "$19.00" },
//     {
//       id: "local-pickup",
//       name: "Local pickup",
//       price: 1500,
//       description: "$15.00",
//     },
//   ];

//   // Payment options
//   const paymentOptions = [
//     {
//       id: "cod",
//       name: "Cash on Delivery",
//       description: "Pay with cash upon delivery.",
//       logo: "/cod.png",
//     },
//     {
//       id: "bkash",
//       name: "bKash",
//       description: "Pay securely using your bKash account.",
//       logo: "/bksh.png", // optional logo path
//     },
//     {
//       id: "nagad",
//       name: "Nagad",
//       description: "Pay easily through Nagad mobile banking.",
//       logo: "/nagad.png", // optional logo path
//     },
//     {
//       id: "sslcommerz",
//       name: "SSLCommerz",
//       description:
//         "Pay using cards, mobile banking, or internet banking through SSLCommerz.",
//       logo: "/ssl.png", // optional logo path
//     },
//   ];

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

//   const selectedShipping = shippingOptions.find(
//     (option) => option.id === shippingMethod
//   );
//   const shippingCost = selectedShipping?.price || 0;

//   const calculateDiscount = () => {
//     if (!appliedCoupon) return 0;
//     if (appliedCoupon.isPercentage) {
//       return Math.round(cartTotal * appliedCoupon.discount);
//     }
//     return appliedCoupon.discount;
//   };

//   const discount = calculateDiscount();
//   const finalTotal = cartTotal + shippingCost - discount;

//   useEffect(() => {
//     setMounted(true);
//     dispatch(loadCartFromStorage());
//   }, [dispatch]);

//   useEffect(() => {
//     if (mounted && cartItems.length === 0) {
//       router.push("/order-success");
//     }
//   }, [mounted, cartItems.length, router]);

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleApplyCoupon = () => {
//     const coupon = availableCoupons.find(
//       (c) => c.code.toLowerCase() === couponCode.toLowerCase()
//     );
//     if (coupon) {
//       setAppliedCoupon(coupon);
//       setCouponCode("");
//       toast.success(`Coupon ${coupon.code} applied successfully!`);
//     } else {
//       toast.error("Invalid coupon code");
//     }
//   };

//   const handleContinueToShipping = () => {
//     // Validate required fields
//     if (!formData.fullName || !formData.address || !formData.phone) {
//       toast.error("Please fill in all required fields");
//       return;
//     }
//     setCurrentStep("shipping");
//   };

//   const handleContinueToPayment = () => {
//     setCurrentStep("payment");
//   };

//   const handlePlaceOrder = async () => {
//     try {
//       // Simulate order processing
//       toast.success("Order placed successfully!");

//       // Clear cart
//       // router.push("/order-success");
//       dispatch(clearCart());

//       // Redirect to success page
//       setTimeout(() => {
//         router.push("/order-success");
//       }, 500);
//     } catch (error) {
//       toast.error("Failed to place order. Please try again.");
//     }
//   };

//   // const [formData, setFormData] = useState({ phone: "" });
//   const [otp, setOtp] = useState(Array(6).fill(""));
//   const [showModal, setShowModal] = useState(false);
//   const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

//   const handleOTPInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const isValidBDPhoneNumber = (number: string) => {
//     return /^01[3-9]\d{8}$/.test(number);
//   };

//   // Auto open OTP modal after valid phone input
//   useEffect(() => {
//     if (isValidBDPhoneNumber(formData.phone)) {
//       setShowModal(true);
//     }
//   }, [formData.phone]);

//   // OTP input change handler
//   const handleOTPChange = (index: number, value: string) => {
//     if (!/^\d?$/.test(value)) return; // allow only single digit
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyDown = (
//     e: React.KeyboardEvent<HTMLInputElement>,
//     index: number
//   ) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }
//   };

//   const handleOTPSubmit = () => {
//     const otpCode = otp.join("");
//     console.log("OTP Submitted:", otpCode);
//     setShowModal(false);
//   };

//   if (!mounted) {
//     return (
//       <div className="w-11/12 mx-auto px-4 py-8">
//         <div className="animate-pulse">
//           <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             <div className="lg:col-span-2 h-96 bg-gray-200 rounded"></div>
//             <div className="h-96 bg-gray-200 rounded"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (cartItems.length === 0) {
//     return null; // Will redirect to cart
//   }

//   return (
//     <div className="md:w-10/12 w-11/12 mx-auto py-8 poppins">
//       {/* Progress Steps */}
//       <Step></Step>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Checkout Form */}
//         <div className="lg:col-span-2 space-y-8">
//           {currentStep === "information" && (
//             <Card className="bg-white rounded-lg shadow-xs border border-gray-200">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <MapPin className="h-5 w-5" />
//                   Shipping address
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-1">
//                     <Label htmlFor="fullName">
//                       Name<span className="text-red-500">*</span>
//                     </Label>
//                     <Input
//                       className="rounded-sm py-5"
//                       id="fullName"
//                       placeholder="Enter your full name"
//                       value={formData.fullName}
//                       onChange={(e) =>
//                         handleInputChange("fullName", e.target.value)
//                       }
//                       required
//                     />
//                   </div>

//                   <div className="space-y-1">
//                     <Label htmlFor="phone">
//                       Phone <span className="text-red-500">*</span>
//                     </Label>

//                     <div className="relative">
//                       <Input
//                         className="rounded-sm py-5 pr-28"
//                         id="phone"
//                         placeholder="Enter your phone number"
//                         value={formData.phone}
//                         onChange={(e) =>
//                           handleOTPInputChange("phone", e.target.value)
//                         }
//                         required
//                       />
//                       <button
//                         type="button"
//                         onClick={() => {
//                           if (isValidBDPhoneNumber(formData.phone))
//                             setShowModal(true);
//                           else alert("Invalid phone number");
//                         }}
//                         // className="absolute right-0 top-1/2 -translate-y-1/2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-xs px-3 py-3  font-medium hover:bg-blue-700 cursor-pointer transition rounded-r-sm"
//                         className="absolute right-2 top-1/2 -translate-y-1/2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-xs px-3 py-1  font-medium hover:bg-blue-700 cursor-pointer rounded-xs transition"
//                       >
//                         Verify
//                       </button>
//                     </div>

//                     {/* OTP Modal */}
//                     <Dialog open={showModal} onOpenChange={setShowModal}>
//                       <DialogContent className="sm:max-w-sm">
//                         <DialogHeader>
//                           <DialogTitle>Verify Your Phone</DialogTitle>
//                         </DialogHeader>
//                         <p className="text-sm mb-4">
//                           Enter the 6-digit OTP sent to {formData.phone}
//                         </p>

//                         <div className="flex justify-center gap-2 mb-4">
//                           {otp.map((digit, index) => (
//                             <Input
//                               key={index}
//                               type="text"
//                               maxLength={1}
//                               value={digit}
//                               onChange={(e) =>
//                                 handleOTPChange(index, e.target.value)
//                               }
//                               onKeyDown={(e) => handleKeyDown(e, index)}
//                               ref={(el) => (inputRefs.current[index] = el)}
//                               className="w-10 h-12 text-center text-lg font-semibold border border-gray-400 rounded"
//                             />
//                           ))}
//                         </div>

//                         <button
//                           onClick={handleOTPSubmit}
//                           className="w-full py-2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white rounded transition"
//                         >
//                           Verify OTP!
//                         </button>
//                       </DialogContent>
//                     </Dialog>
//                   </div>

//                   {/* <div>
//                     <Label htmlFor="lastName">Last name</Label>
//                     <Input
//                       id="lastName"
//                       placeholder="Last Name"
//                       value={formData.lastName}
//                       onChange={(e) =>
//                         handleInputChange("lastName", e.target.value)
//                       }
//                     />
//                   </div> */}
//                 </div>

//                 {/* <div>
//                   <Label htmlFor="country">Country / Region *</Label>
//                   <select
//                     id="country"
//                     className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     value={formData.country}
//                     onChange={(e) =>
//                       handleInputChange("country", e.target.value)
//                     }
//                   >
//                     <option value="Bangladesh">Bangladesh</option>
//                     <option value="India">India</option>
//                     <option value="Pakistan">Pakistan</option>
//                     <option value="USA">United States</option>
//                   </select>
//                 </div> */}

//                 <div className="space-y-1">
//                   <Label htmlFor="address">
//                     Address<span className="text-red-500">*</span>
//                   </Label>
//                   <Input
//                     className="rounded-sm py-5"
//                     id="address"
//                     placeholder="Address"
//                     value={formData.address}
//                     onChange={(e) =>
//                       handleInputChange("address", e.target.value)
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="space-y-1">
//                   <Label htmlFor="email">Email address (optional)</Label>
//                   <Input
//                     className="rounded-sm py-5"
//                     id="email"
//                     type="email"
//                     placeholder="your@email.com"
//                     value={formData.email}
//                     onChange={(e) => handleInputChange("email", e.target.value)}
//                   />
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {currentStep === "information" && (
//             <Card className="rounded-lg">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <CreditCard className="h-5 w-5" />
//                   Payment Methods
//                 </CardTitle>
//                 <p className="text-sm text-gray-500">
//                   All transactions are secure and encrypted.
//                 </p>
//               </CardHeader>
//               <CardContent>
//                 <RadioGroup
//                   value={paymentMethod}
//                   onValueChange={setPaymentMethod}
//                 >
//                   {paymentOptions.map((option) => (
//                     <div
//                       key={option.id}
//                       className="border rounded-sm overflow-hidden transition-all duration-300"
//                     >
//                       <div className="flex items-center space-x-2 p-3.5">
//                         <RadioGroupItem
//                           className="cursor-pointer"
//                           value={option.id}
//                           id={option.id}
//                         />
//                         <Label
//                           htmlFor={option.id}
//                           className="flex-1 cursor-pointer flex items-center justify-between"
//                         >
//                           <span>{option.name}</span>
//                           {option.logo && (
//                             <Image
//                               src={option.logo || "/placeholder.svg"}
//                               alt={option.name}
//                               width={20}
//                               height={20}
//                             />
//                           )}
//                         </Label>
//                       </div>

//                       {/* Animated expanding section */}
//                       <div
//                         className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50 px-4 text-sm text-gray-600 ${
//                           paymentMethod === option.id
//                             ? "max-h-40 pb-4 pt-3"
//                             : "max-h-0"
//                         }`}
//                       >
//                         <p>{option.description}</p>
//                       </div>
//                     </div>
//                   ))}

//                   {/* Guaranteed Safe Checkout */}
//                   <div className="flex flex-col items-center gap-2 relative mt-6">
//                     <h1 className="font-medium text-center text-base text-black relative top-5 z-50 bg-gray-50 px-4">
//                       Guaranteed Safe Checkout
//                     </h1>

//                     <div className="border md:rounded-lg rounded-md p-4 md:px-28 px-10 flex justify-center">
//                       <Image
//                         alt="Payment Methods"
//                         width={550}
//                         height={550}
//                         src="/SSLCommerz-Pay-With-logo-All-Size-01.png"
//                       />
//                     </div>
//                   </div>
//                 </RadioGroup>
//               </CardContent>
//             </Card>
//           )}

//           {/* Order Notes */}
//           <Card className="bg-white rounded-lg shadow-xs border border-gray-200">
//             <div className="flex items-center gap-1 pl-6">
//               <NotebookPen size={20}></NotebookPen>
//               <CardTitle>Order notes (optional)</CardTitle>
//             </div>
//             <CardContent>
//               <Textarea
//                 className="rounded-xs shadow-none"
//                 placeholder="Notes about your order, e.g. special notes for delivery."
//                 value={formData.orderNotes}
//                 onChange={(e) =>
//                   handleInputChange("orderNotes", e.target.value)
//                 }
//                 rows={4}
//               />
//             </CardContent>
//           </Card>

//           {/* Navigation Buttons */}
//           <div className="flex justify-between w-full">
//             {currentStep === "information" && (
//               <button
//                 onClick={handlePlaceOrder}
//                 className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-2 rounded-full text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
//               >
//                 <Box size={18}></Box>
//                 Place order
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="space-y-6 sticky top-20">
//           {/* Cart Items */}
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2">
//                   <div className="relative inline-block">
//                     {/* Your image */}
//                     <Image
//                       src="/10.jpg" // replace with your actual image path
//                       alt="Product"
//                       width={60}
//                       height={60}
//                       className="rounded-md object-cover"
//                     />

//                     {/* Badge */}
//                     <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-blue-700 text-white text-[10px] font-semibold w-5 h-5 flex items-center justify-center rounded-full">
//                       1
//                     </div>
//                   </div>
//                   <span className="font-semibold text-gray-800">
//                     Digital Lamp
//                   </span>
//                 </div>
//                 <span className="font-semibold text-sm">
//                   {formatPrice(cartTotal)}
//                 </span>

//                 <Trash2 size={18} color="red"></Trash2>
//               </div>
//             </CardHeader>
//           </Card>

//           {/* Coupon Section */}
//           <Card>
//             <CardContent className="pt-6">
//               <div className="flex items-center gap-2 mb-3">
//                 <span className="text-sm flex items-center gap-1 font-medium">
//                   <Tag size={15}></Tag> Have a coupon code?
//                 </span>
//                 <button className="text-sm text-red-500 hover:underline">
//                   Close
//                 </button>
//               </div>
//               <div className="flex gap-1.5 mb-4">
//                 <Input
//                   placeholder="Coupon code"
//                   value={couponCode}
//                   onChange={(e) => setCouponCode(e.target.value)}
//                   className="flex-1 border border-blue-800/70 rounded-l-full"
//                 />
//                 <button
//                   onClick={handleApplyCoupon}
//                   className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white pl-4 pr-5 py-0.5 rounded-r-full text-sm font-medium cursor-pointer hover:scale-105 transition"
//                 >
//                   Apply
//                 </button>
//               </div>

//               {/* Available Coupons */}
//               <div className="space-y-2">
//                 <div className="text-sm font-medium">Available Coupon</div>
//                 <div className="flex gap-2">
//                   {availableCoupons.map((coupon) => (
//                     <div
//                       key={coupon.code}
//                       className="border rounded-sm border-gray-200 p-3 flex-1"
//                     >
//                       <div className="flex items-center gap-2 mb-1 ">
//                         <input
//                           className="cursor-pointer"
//                           type="radio"
//                           name="coupon"
//                           checked={appliedCoupon?.code === coupon.code}
//                           onChange={() => setAppliedCoupon(coupon)}
//                         />
//                         <span className="font-bold text-xs">
//                           {coupon.description}
//                         </span>
//                       </div>
//                       <div className="text-xs text-gray-500 mb-1">
//                         {coupon.code}
//                       </div>
//                       <div className="text-xs text-gray-400">
//                         {coupon.expiry}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Order Total */}
//           <Card>
//             <CardContent className="pt-6 space-y-3">
//               <div className="flex justify-between">
//                 <span>Subtotal</span>
//                 <span className="font-semibold">{formatPrice(cartTotal)}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span>Shipping</span>
//                 <span className="font-semibold">
//                   {selectedShipping
//                     ? selectedShipping.description
//                     : "Flat rate: $19.00"}
//                 </span>
//               </div>

//               {appliedCoupon && (
//                 <div className="flex justify-between text-sm font-medium">
//                   <span>Discount ({appliedCoupon.code})</span>
//                   <span className="text-red-500 ">
//                     -{formatPrice(discount)}
//                   </span>
//                 </div>
//               )}

//               <Separator />

//               <div className="flex justify-between text-xl font-bold">
//                 <span>Total</span>
//                 <span>{formatPrice(finalTotal)}</span>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Other Customers Also Bought */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-base">
//                 Other Customers Also Bought
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="flex items-center gap-3 p-3 border rounded-lg">
//                 <Image
//                   src="/placeholder.svg?height=60&width=60"
//                   alt="Short Sleeved Sway"
//                   width={60}
//                   height={60}
//                   className="rounded-md object-cover"
//                 />
//                 <div className="flex-1">
//                   <h4 className="font-medium text-sm">Short Sleeved Sway</h4>
//                   <div className="flex items-center gap-2 text-sm ">
//                     <span className="font-semibold">$28.00</span>
//                     <span className="text-gray-500 line-through">$66.00</span>
//                   </div>
//                 </div>
//                 <button title="Add to cart" className="cursor-pointer">
//                   <ShoppingBag size={20} color="blue"></ShoppingBag>
//                 </button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { loadCartFromStorage, clearCart } from "@/store/slices/cartSlice";
import { formatPrice } from "@/lib/utils";
import {
  ArrowLeft,
  CreditCard,
  Truck,
  MapPin,
  Apple,
  NotebookPen,
  Tag,
  Trash2,
  Box,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Step from "@/components/Step";

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);
  const cartItemCount = useAppSelector((state) => state.cart.itemCount);

  const [mounted, setMounted] = useState(false);
  const [currentStep, setCurrentStep] = useState("information");
  const [shippingMethod, setShippingMethod] = useState("flat-rate");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    fullName: "",
    lastName: "",
    country: "Bangladesh",
    address: "",
    phone: "",
    email: "",
    orderNotes: "",
  });

  // Shipping options
  const shippingOptions = [
    { id: "flat-rate", name: "Flat rate", price: 1900, description: "$19.00" },
    {
      id: "local-pickup",
      name: "Local pickup",
      price: 1500,
      description: "$15.00",
    },
  ];

  // Payment options
  const paymentOptions = [
    {
      id: "cod",
      name: "Cash on Delivery",
      description: "Pay with cash upon delivery.",
      logo: "/cod.png",
    },
    {
      id: "bkash",
      name: "bKash",
      description: "Pay securely using your bKash account.",
      logo: "/bksh.png", // optional logo path
    },
    {
      id: "nagad",
      name: "Nagad",
      description: "Pay easily through Nagad mobile banking.",
      logo: "/nagad.png", // optional logo path
    },
    {
      id: "sslcommerz",
      name: "SSLCommerz",
      description:
        "Pay using cards, mobile banking, or internet banking through SSLCommerz.",
      logo: "/ssl.png", // optional logo path
    },
  ];

  // Mock coupon data
  const availableCoupons = [
    {
      code: "GIFT",
      discount: 1000,
      description: "$10.00 Discount",
      expiry: "Never expire",
    },
    {
      code: "NS30",
      discount: 0.3,
      description: "30% Discount",
      expiry: "Valid until 03/31/2030",
      isPercentage: true,
    },
  ];

  const selectedShipping = shippingOptions.find(
    (option) => option.id === shippingMethod
  );
  const shippingCost = selectedShipping?.price || 0;

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.isPercentage) {
      return Math.round(cartTotal * appliedCoupon.discount);
    }
    return appliedCoupon.discount;
  };

  const discount = calculateDiscount();
  const finalTotal = cartTotal + shippingCost - discount;

  useEffect(() => {
    setMounted(true);
    dispatch(loadCartFromStorage());
  }, [dispatch]);

  useEffect(() => {
    if (mounted && cartItems.length === 0) {
      router.push("/order-success");
    }
  }, [mounted, cartItems.length, router]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyCoupon = () => {
    const coupon = availableCoupons.find(
      (c) => c.code.toLowerCase() === couponCode.toLowerCase()
    );
    if (coupon) {
      setAppliedCoupon(coupon);
      setCouponCode("");
      toast.success(`Coupon ${coupon.code} applied successfully!`);
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const handleContinueToShipping = () => {
    // Validate required fields
    if (!formData.fullName || !formData.address || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    setCurrentStep("shipping");
  };

  const handleContinueToPayment = () => {
    setCurrentStep("payment");
  };

  const handlePlaceOrder = async () => {
    try {
      // Simulate order processing
      toast.success("Order placed successfully!");

      // Clear cart
      // router.push("/order-success");
      dispatch(clearCart());

      // Redirect to success page
      setTimeout(() => {
        router.push("/order-success");
      }, 500);
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    }
  };

  // const [formData, setFormData] = useState({ phone: "" });
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [showModal, setShowModal] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOTPInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const sanitizeBDPhoneNumber = (input: string): string | null => {
    // Allow only digits, spaces, dashes, parentheses, and an optional starting "+"
    const allowedChars = /^[\d\s\-\+()]+$/;
    if (!allowedChars.test(input)) {
      return null; // Contains letters or invalid characters
    }

    const digitsOnly = input.replace(/\D/g, "");

    let normalized = digitsOnly;

    if (normalized.startsWith("8801")) {
      normalized = "0" + normalized.slice(3);
    } else if (normalized.startsWith("88") && normalized[2] === "0") {
      normalized = normalized.slice(2);
    }

    return /^01[3-9]\d{8}$/.test(normalized) ? normalized : null;
  };

  // Auto open OTP modal after valid phone input
  useEffect(() => {
    const cleanedNumber = sanitizeBDPhoneNumber(formData.phone);

    if (cleanedNumber) {
      setShowModal(true);
    }
  }, [formData.phone]);

  // OTP input change handler
  const handleOTPChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return; // allow only single digit
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOTPSubmit = () => {
    const otpCode = otp.join("");
    console.log("OTP Submitted:", otpCode);
    setShowModal(false);
  };

  if (!mounted) {
    return (
      <div className="w-11/12 mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-96 bg-gray-200 rounded"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return null; // Will redirect to cart
  }

  return (
    <div className="md:w-10/12 w-11/12 mx-auto py-8 poppins">
      {/* Progress Steps */}
      <Step></Step>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {currentStep === "information" && (
            <Card className="bg-white rounded-lg shadow-xs border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="fullName">
                      Name<span className="text-red-500">*</span>
                    </Label>
                    <Input
                      className="rounded-sm py-5"
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="phone">
                      Phone <span className="text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <Input
                        id="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                      />

                      <button
                        type="button"
                        onClick={() => {
                          const cleaned = sanitizeBDPhoneNumber(formData.phone);

                          if (cleaned) {
                            setShowModal(true);
                          } else {
                            toast.error("Invalid phone number format!");
                            // Keep user input as-is
                          }
                        }}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 
    ${
      sanitizeBDPhoneNumber(formData.phone)
        ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:bg-blue-700 cursor-pointer"
        : "bg-gray-300 cursor-not-allowed"
    } 
    text-white text-xs px-3 py-1 font-medium rounded-xs transition`}
                      >
                        Verify
                      </button>
                    </div>

                    {/* OTP Modal */}
                    <Dialog open={showModal} onOpenChange={setShowModal}>
                      <DialogContent className="sm:max-w-sm">
                        <DialogHeader>
                          <DialogTitle>Verify Your Phone</DialogTitle>
                        </DialogHeader>
                        <p className="text-sm mb-4">
                          Enter the 6-digit OTP sent to {formData.phone}
                        </p>

                        <div className="flex justify-center gap-2 mb-4">
                          {otp.map((digit, index) => (
                            <Input
                              key={index}
                              type="text"
                              maxLength={1}
                              value={digit}
                              onChange={(e) =>
                                handleOTPChange(index, e.target.value)
                              }
                              onKeyDown={(e) => handleKeyDown(e, index)}
                              ref={(el) => (inputRefs.current[index] = el)}
                              className="w-10 h-12 text-center text-lg font-semibold border border-gray-400 rounded"
                            />
                          ))}
                        </div>

                        <button
                          onClick={handleOTPSubmit}
                          className="w-full py-2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white rounded transition"
                        >
                          Verify OTP!
                        </button>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* <div>
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                    />
                  </div> */}
                </div>

                {/* <div>
                  <Label htmlFor="country">Country / Region *</Label>
                  <select
                    id="country"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                  >
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="India">India</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="USA">United States</option>
                  </select>
                </div> */}

                <div className="space-y-1">
                  <Label htmlFor="address">
                    Address<span className="text-red-500">*</span>
                  </Label>
                  <Input
                    className="rounded-sm py-5"
                    id="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="email">Email address (optional)</Label>
                  <Input
                    className="rounded-sm py-5"
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "information" && (
            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </CardTitle>
                <p className="text-sm text-gray-500">
                  All transactions are secure and encrypted.
                </p>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  {paymentOptions.map((option) => (
                    <div
                      key={option.id}
                      className="border rounded-sm overflow-hidden transition-all duration-300"
                    >
                      <div className="flex items-center space-x-2 p-3.5">
                        <RadioGroupItem
                          className="cursor-pointer"
                          value={option.id}
                          id={option.id}
                        />
                        <Label
                          htmlFor={option.id}
                          className="flex-1 cursor-pointer flex items-center justify-between"
                        >
                          <span>{option.name}</span>
                          {option.logo && (
                            <Image
                              src={option.logo || "/placeholder.svg"}
                              alt={option.name}
                              width={20}
                              height={20}
                            />
                          )}
                        </Label>
                      </div>

                      {/* Animated expanding section */}
                      <div
                        className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50 px-4 text-sm text-gray-600 ${
                          paymentMethod === option.id
                            ? "max-h-40 pb-4 pt-3"
                            : "max-h-0"
                        }`}
                      >
                        <p>{option.description}</p>
                      </div>
                    </div>
                  ))}

                  {/* Guaranteed Safe Checkout */}
                  <div className="flex flex-col items-center gap-2 relative mt-6">
                    <h1 className="font-medium text-center text-base text-black relative top-5 z-50 bg-gray-50 px-4">
                      Guaranteed Safe Checkout
                    </h1>

                    <div className="border md:rounded-lg rounded-md p-4 md:px-28 px-10 flex justify-center">
                      <Image
                        alt="Payment Methods"
                        width={550}
                        height={550}
                        src="/SSLCommerz-Pay-With-logo-All-Size-01.png"
                      />
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {/* Order Notes */}
          <Card className="bg-white rounded-lg shadow-xs border border-gray-200">
            <div className="flex items-center gap-1 pl-6">
              <NotebookPen size={20}></NotebookPen>
              <CardTitle>Order notes (optional)</CardTitle>
            </div>
            <CardContent>
              <Textarea
                className="rounded-xs shadow-none"
                placeholder="Notes about your order, e.g. special notes for delivery."
                value={formData.orderNotes}
                onChange={(e) =>
                  handleInputChange("orderNotes", e.target.value)
                }
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between w-full">
            {currentStep === "information" && (
              <button
                onClick={handlePlaceOrder}
                className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-2 rounded-full text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
              >
                <Box size={18}></Box>
                Place order
              </button>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6 sticky top-20">
          {/* Cart Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative inline-block">
                    {/* Your image */}
                    <Image
                      src="/10.jpg" // replace with your actual image path
                      alt="Product"
                      width={60}
                      height={60}
                      className="rounded-md object-cover"
                    />

                    {/* Badge */}
                    <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-blue-700 text-white text-[10px] font-semibold w-5 h-5 flex items-center justify-center rounded-full">
                      1
                    </div>
                  </div>
                  <span className="font-semibold text-gray-800">
                    Digital Lamp
                  </span>
                </div>
                <span className="font-semibold text-sm">
                  {formatPrice(cartTotal)}
                </span>

                <Trash2 size={18} color="red"></Trash2>
              </div>
            </CardHeader>
          </Card>

          {/* Coupon Section */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm flex items-center gap-1 font-medium">
                  <Tag size={15}></Tag> Have a coupon code?
                </span>
                <button className="text-sm text-red-500 hover:underline">
                  Close
                </button>
              </div>
              <div className="flex gap-1.5 mb-4">
                <Input
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 border border-blue-800/70 rounded-l-full"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white pl-4 pr-5 py-0.5 rounded-r-full text-sm font-medium cursor-pointer hover:scale-105 transition"
                >
                  Apply
                </button>
              </div>

              {/* Available Coupons */}
              <div className="space-y-2">
                <div className="text-sm font-medium">Available Coupon</div>
                <div className="flex gap-2">
                  {availableCoupons.map((coupon) => (
                    <div
                      key={coupon.code}
                      className="border rounded-sm border-gray-200 p-3 flex-1"
                    >
                      <div className="flex items-center gap-2 mb-1 ">
                        <input
                          className="cursor-pointer"
                          type="radio"
                          name="coupon"
                          checked={appliedCoupon?.code === coupon.code}
                          onChange={() => setAppliedCoupon(coupon)}
                        />
                        <span className="font-bold text-xs">
                          {coupon.description}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mb-1">
                        {coupon.code}
                      </div>
                      <div className="text-xs text-gray-400">
                        {coupon.expiry}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Total */}
          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(cartTotal)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">
                  {selectedShipping
                    ? selectedShipping.description
                    : "Flat rate: $19.00"}
                </span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-sm font-medium">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span className="text-red-500 ">
                    -{formatPrice(discount)}
                  </span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Other Customers Also Bought */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Other Customers Also Bought
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Image
                  src="/placeholder.svg?height=60&width=60"
                  alt="Short Sleeved Sway"
                  width={60}
                  height={60}
                  className="rounded-md object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Short Sleeved Sway</h4>
                  <div className="flex items-center gap-2 text-sm ">
                    <span className="font-semibold">$28.00</span>
                    <span className="text-gray-500 line-through">$66.00</span>
                  </div>
                </div>
                <button title="Add to cart" className="cursor-pointer">
                  <ShoppingBag size={20} color="blue"></ShoppingBag>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
