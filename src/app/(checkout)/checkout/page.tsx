// "use client";
// import { useState, useEffect, useRef } from "react";
// import { LuInbox } from "react-icons/lu";
// import type React from "react";
// import { RxCross2 } from "react-icons/rx";
// import Image from "next/image";
// import Link from "next/link";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { AnimatePresence, motion } from "framer-motion";
// import { FileText } from "lucide-react";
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
//   CreditCard,
//   MapPin,
//   NotebookPen,
//   Tag,
//   Trash2,
//   Box,
//   ShoppingBag,
//   ChevronDown,
//   X,
//   Minus,
//   Plus,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { IoIosArrowForward } from "react-icons/io";
// import { Button } from "@/components/ui/button";
// import { useCartActions } from "@/hooks/useCartActions";
// import { Checkbox } from "@/components/ui/checkbox";
// import axios from "axios";

// export default function CheckoutPage() {
//   const router = useRouter();
//   const dispatch = useAppDispatch();
//   const cartItems = useAppSelector((state) => state.cart.items);
//   const cartItemCount = useAppSelector((state) => state.cart.itemCount);
//   const [mounted, setMounted] = useState(false);
//   const [currentStep, setCurrentStep] = useState("information");
//   const [shippingMethod, setShippingMethod] = useState("flat-rate");
//   const [paymentMethod, setPaymentMethod] = useState("cod");
//   const [couponCode, setCouponCode] = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [deliveryCharge, setDeliveryCharge] = useState(0);

//   // Mobile cart drawer state
//   const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

//   // console.log(cartItems);
//   const [paymentType, setPaymentType] = useState("full"); // "initial" or "full"
//   const [paymentAmount, setPaymentAmount] = useState(0);

//   const handleSelect = (type) => {
//     setPaymentType(type);
//     setPaymentAmount(type === "initial" ? 300 : 0);
//   };

//   // Form data
//   const [formData, setFormData] = useState({
//     fullName: "",
//     country: "Bangladesh",
//     address: "",
//     area: "",
//     phone: "",
//     email: "",
//     orderNotes: "",
//   });

//   // Shipping options
//   const shippingOptions = [
//     { id: "flat-rate", name: "Flat rate", price: 70, description: "$19.00" },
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
//       deliveryCharge: 250,
//     },
//     {
//       id: "bkash",
//       name: "bKash",
//       description: "Pay securely using your bKash account.",
//       logo: "/bksh.png", // optional logo path
//       deliveryCharge: 250,
//     },
//     {
//       id: "nagad",
//       name: "Nagad",
//       description: "Pay easily through Nagad mobile banking.",
//       logo: "/nagad.png", // optional logo path
//       deliveryCharge: 250,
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

//   const {
//     handleIncrementQuantity,
//     handleDecrementQuantity,
//     handleRemoveFromCart,
//   } = useCartActions();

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

//   const getDiscountedPrice = (item) => {
//     const currProductDiscount = cartItems.map((p) =>
//       p.quantity_discounts.find((d) => d.id === item.discounted_id)
//     );
//     if (currProductDiscount?.[0].discount_type !== "amount") {
//       return (
//         item.retails_price -
//         (item.retails_price *
//           parseInt(currProductDiscount?.[0]?.discount_value)) /
//           100
//       );
//     }
//     return (
//       item.retails_price - parseInt(currProductDiscount?.[0]?.discount_value)
//     );
//   };

//   const cartTotal = cartItems.reduce((prev, curr) => {
//     if (curr.discounted_id) {
//       return prev + getDiscountedPrice(curr) * curr.quantity;
//     } else {
//       return prev + curr.retails_price * curr.quantity;
//     }
//   }, 0);

//   const discount = calculateDiscount();
//   const finalTotal = cartTotal + shippingCost - discount;

//   useEffect(() => {
//     setMounted(true);
//     dispatch(loadCartFromStorage());
//   }, [dispatch]);

//   // useEffect(() => {
//   //   if (mounted && cartItems.length === 0) {
//   //     router.push("/order-success");
//   //   }
//   // }, [mounted, cartItems.length, router]);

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
//     if (
//       !formData.fullName &&
//       !formData.phone &&
//       !formData.address &&
//       !formData.area
//     ) {
//       toast.error("Add * marked information first");
//       return;
//     }
//     const payload = {
//       pay_mode: "Cash",
//       paid_amount: cartTotal,
//       sub_total: cartTotal,
//       vat: 0,
//       tax: 0,
//       discount: "",
//       coupon_code: "",
//       product: cartItems.map((item) => {
//         if (item.product_item_id) {
//           return {
//             product_id: item.id,
//             qty: 1,
//             price: item.discount
//               ? item.discount_type === "amount"
//                 ? item.retails_price - item.discount
//                 : item.retails_price -
//                   (item.retails_price * item.discount) / 100
//               : item.retails_price,
//             mode: 1,
//             size: 1,
//             sales_id: 3,
//             product_item_id: item.product_item_id,
//           };
//         } else {
//           return {
//             product_id: item.id,
//             qty: item.quantity,
//             price:item.discounted_id ? getDiscountedPrice(item) : item.discount
//               ? item.discount_type === "amount"
//                 ? item.retails_price - item.discount
//                 : item.retails_price -
//                   (item.retails_price * item.discount) / 100
//               : item.retails_price,
//             mode: 1,
//             size: 1,
//             sales_id: 3,
//           };
//         }
//       }),
//       delivery_method_id: 1,
//       delivery_note: formData.orderNotes,
//       email: formData.email,
//       delivery_info_id: 1,
//       delivery_customer_name: formData.fullName,
//       delivery_customer_address: formData.address,
//       delivery_customer_phone: formData.phone,
//       delivery_fee: 70,
//       payment_method: [
//         {
//           payment_type_category_id: 392,
//           payment_type_id: 448,
//           payment_amount: cartTotal,
//         },
//       ],
//       variants: [],
//       imeis: [],
//       created_at: "",
//       customer_id: "",
//       customer_name: formData.fullName,
//       customer_phone: formData.phone,
//       sales_id: 215,
//       user_id: 215,
//       wholeseller_id: null,
//       status: 3,
//     };
  
//     try {
//       const res = await axios.post(
//         `${process.env.NEXT_PUBLIC_API}/public/ecommerce-sales-with-check`,
//         payload
//       );
//       if (res.data?.data?.invoice_id) {
//         toast.success("Order placed successfully!");
//         dispatch(clearCart());
//         setTimeout(() => {
//           router.push(`/order-success/${res.data.data.invoice_id}`);
//         }, 500);
//       }
//     } catch (error) {
//       toast.error("Failed to place order. Please try again.");
//     }
//   };

//   // const [formData, setFormData] = useState({ phone: "" });
//   const [otp, setOtp] = useState(Array(4).fill(""));
//   const [showModal, setShowModal] = useState(false);
//   const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

//   const handleOTPInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const sanitizeBDPhoneNumber = (input: string): string | null => {
//     const allowedChars = /^[\d\s\-+()]+$/;
//     if (!allowedChars.test(input)) {
//       return null;
//     }
//     const digitsOnly = input.replace(/\D/g, "");
//     let normalized = digitsOnly;
//     if (normalized.startsWith("8801")) {
//       normalized = "0" + normalized.slice(3);
//     } else if (normalized.startsWith("88") && normalized[2] === "0") {
//       normalized = normalized.slice(2);
//     }
//     return /^01[3-9]\d{8}$/.test(normalized) ? normalized : null;
//   };

//   useEffect(() => {
//     const cleanedNumber = sanitizeBDPhoneNumber(formData.phone);

//     if (!cleanedNumber) {
//       return;
//     }
//     const handleGetOtp = async (
//       phone_number: string,
//       otp_code: string | null = null
//     ) => {
//       const res = await axios.post(
//         `${process.env.NEXT_PUBLIC_API}/public/verify-phone-otp`,
//         {
//           phone: phone_number,
//           user_id: process.env.NEXT_PUBLIC_USER_ID,
//           otp_code,
//         }
//       );
//       console.log(res.data);
//       return res.data;
//     };
//     handleGetOtp(cleanedNumber);
//   }, [formData.phone]);

//   const handleOTPChange = (index: number, value: string) => {
//     if (!/^\d?$/.test(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);
//     if (value && index < 3) {
//       inputRefs.current[index + 1]?.focus();
//     }
//     if (!/^\d*$/.test(value)) return;
//     if (value && index < otp.length - 1) {
//       inputRefs.current[index + 1]?.focus();
//     }

//     if (newOtp.every((digit) => digit !== "")) {
//       setTimeout(() => {
//         handleOTPSubmit();
//         setShowModal(false);
//         toast.success("OTP Verified!");
//       }, 300);
//     }
//   };

//   useEffect(() => {
//     if (showModal) {
//       setOtp(["", "", "", ""]);
//     }
//   }, [showModal]);

//   const handleKeyDown = (
//     e: React.KeyboardEvent<HTMLInputElement>,
//     index: number
//   ) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }
//   };
//   const [isOpen, setIsOpen] = useState(false);
//   const [isOpen2, setIsOpen2] = useState(false);

//   const handleOTPSubmit = () => {
//     const otpCode = otp.join("");
//     console.log("OTP Submitted:", otpCode);
//     setShowModal(false);
//   };

//   const [seconds, setSeconds] = useState(20);
//   const [isTimerActive, setIsTimerActive] = useState(true);

//   useEffect(() => {
//     let timer;
//     if (isTimerActive && seconds > 0) {
//       timer = setTimeout(() => {
//         setSeconds((prev) => prev - 1);
//       }, 1000);
//     }
//     if (seconds === 0) {
//       setIsTimerActive(false);
//     }
//     return () => clearTimeout(timer);
//   }, [seconds, isTimerActive]);

//   const handleResend = () => {
//     console.log("Resend Code Triggered");
//     setSeconds(20);
//     setIsTimerActive(true);
//   };

//   useEffect(() => {
//     if (paymentType === "initial") {
//       toast.success("Pay a portion now, rest later");
//     }
//   }, [paymentType]);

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

//   // if (cartItems.length === 0) {
//   //   return null; // Will redirect to cart
//   // }

//   console.log(cartItems);

//   return (
//     <div className="md:w-10/12 w-11/12 mx-auto py-8 poppins">
//       {/* Progress Steps */}
//       {/* <Step></Step> */}
//       <div className="md:px-0 px-4">
//         <Link href="/" className="mb-5">
//           <Image
//             alt="logo"
//             width={150}
//             height={150}
//             src="/gadcheap-02.png"
//           ></Image>
//         </Link>
//         <div className="flex items-center md:justify-center gap-4 mb-5 md:mt-0 mt-5 font-medium text-sm">
//           <Link href="/">
//             <h4>Home</h4>
//           </Link>
//           <IoIosArrowForward></IoIosArrowForward>
//           <Link href="/cart">
//             <h4>Cart</h4>
//           </Link>
//           <IoIosArrowForward></IoIosArrowForward>
//           <h4 className="font-bold">Checkout</h4>
//           <IoIosArrowForward></IoIosArrowForward>
//           <h4>Success</h4>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-x-16">
//         {/* Checkout Form */}
//         <div className="space-y-8">
//           {currentStep === "information" && (
//             <Card className="bg-white rounded-lg shadow-xs border border-gray-200 mb-2">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <MapPin className="h-5 w-5" />
//                   Shipping address
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 gap-4">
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
//                         className="rounded-sm py-5"
//                         id="phone"
//                         placeholder="Enter your phone number"
//                         value={formData.phone}
//                         onChange={(e) =>
//                           setFormData((prev) => ({
//                             ...prev,
//                             phone: e.target.value,
//                           }))
//                         }
//                       />
//                       <button
//                         type="button"
//                         onClick={() => {
//                           const cleaned = sanitizeBDPhoneNumber(formData.phone);
//                           if (cleaned) {
//                             setShowModal(true);
//                           } else {
//                             toast.error("Invalid phone number format!");
//                             // Keep user input as-is
//                           }
//                         }}
//                         className={`absolute right-2 top-1/2 -translate-y-1/2     ${
//                           sanitizeBDPhoneNumber(formData.phone)
//                             ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:bg-blue-700 cursor-pointer"
//                             : "bg-gray-300 cursor-not-allowed"
//                         }     text-white text-xs px-3 py-1.5 font-medium rounded-sm transition`}
//                       >
//                         Verify
//                       </button>
//                     </div>
//                     {/* OTP Modal */}
//                     <Dialog open={showModal} onOpenChange={setShowModal}>
//                       <DialogContent className="sm:max-w-sm text-center">
//                         <DialogHeader>
//                           <DialogTitle className="text-center text-2xl font-bold">
//                             Verify Your Phone
//                           </DialogTitle>
//                         </DialogHeader>
//                         <p className="text-sm mb-4">
//                           Enter the 4-digit OTP sent to phone number ending is
//                           +8801***{formData.phone.slice(8, 11)}
//                         </p>
//                         <div className="flex justify-center gap-2 my-8 mb-14">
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
//                         <div className="text-center text-sm poppins">
//                           {isTimerActive ? (
//                             <p className="text-gray-800 font-medium">
//                               Resend code in:{" "}
//                               <span className="font-semibold">
//                                 00:{seconds < 10 ? `0${seconds}` : seconds}s
//                               </span>
//                             </p>
//                           ) : (
//                             <button
//                               onClick={handleResend}
//                               className="text-gray-800 font-medium"
//                             >
//                               Didn&apos;t get a code?{" "}
//                               <Link
//                                 className="font-semibold hover:underline"
//                                 href="#"
//                               >
//                                 Resend it
//                               </Link>
//                             </button>
//                           )}
//                         </div>
//                       </DialogContent>
//                     </Dialog>
//                   </div>
//                 </div>
//                 <div className="space-y-1">
//                   <Label htmlFor="address">
//                     Full Address<span className="text-red-500">*</span>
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
//                   <Label htmlFor="address">
//                     Delivery area<span className="text-red-500">*</span>
//                   </Label>
//                   <Input
//                     className="rounded-sm py-5"
//                     id="area"
//                     placeholder="Search area"
//                     value={formData.area}
//                     onChange={(e) => handleInputChange("area", e.target.value)}
//                     required
//                   />
//                 </div>
//                 {/* <div className="space-y-1">
//                   <Label htmlFor="email">Email address (optional)</Label>
//                   <Input
//                     className="rounded-sm py-5"
//                     id="email"
//                     type="email"
//                     placeholder="your@email.com"
//                     value={formData.email}
//                     onChange={(e) => handleInputChange("email", e.target.value)}
//                   />
//                 </div> */}
//               </CardContent>
//             </Card>
//           )}

//           {/* Mobile Cart Summary Toggle */}
//           <div className="lg:hidden my-4">
//             <div
//               onClick={() => setIsMobileDrawerOpen(true)}
//               className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
//             >
//               <div className="flex items-center gap-2">
//                 <ShoppingBag size={20} className="text-gray-600" />
//                 <span className="font-medium text-gray-800">Your Order</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold text-sm text-gray-800">
//                   {paymentAmount
//                     ? formatPrice(finalTotal - paymentAmount)
//                     : formatPrice(finalTotal)}
//                 </span>
//                 <ChevronDown size={20} className="text-gray-600" />
//               </div>
//             </div>
//           </div>

//           {/* Mobile Bottom Drawer with Framer Motion */}
//           <AnimatePresence>
//             {isMobileDrawerOpen && (
//               <>
//                 {/* Backdrop */}
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 0.3, ease: "easeInOut" }}
//                   className="fixed inset-0 bg-black/50 z-[9998] lg:hidden backdrop-blur-sm"
//                   onClick={() => setIsMobileDrawerOpen(false)}
//                 />

//                 {/* Drawer */}
//                 <motion.div
//                   initial={{ y: "100%" }}
//                   animate={{ y: 0 }}
//                   exit={{ y: "100%" }}
//                   transition={{
//                     type: "spring",
//                     damping: 25,
//                     stiffness: 200,
//                     duration: 0.4,
//                   }}
//                   className="fixed -bottom-8 left-0 right-0 bg-white z-[9999] lg:hidden max-h-[90vh] rounded-t-xl shadow-2xl"
//                 >
//                   {/* Header */}
//                   <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white rounded-t-xl">
//                     <h2 className="text-lg font-semibold text-gray-900">
//                       YOUR ORDER
//                     </h2>
//                     <button
//                       onClick={() => setIsMobileDrawerOpen(false)}
//                       className="p-2 hover:bg-gray-100 rounded-full"
//                     >
//                       <X size={20} className="text-gray-600" />
//                     </button>
//                   </div>

//                   {/* Content */}
//                   <div className="flex-1 overflow-y-auto p-4 space-y-6 max-h-[calc(90vh-80px)]">
//                     {/* Cart Items */}
//                     <div className="space-y-4">
//   {cartItems.length > 0 ? (
//     cartItems.map((cart, idx) => {
//       // ✅ Helper: get image
//       const getImage = () => {
//         if (
//           cart?.product_item_id &&
//           !cart?.bundle_id &&
//           cart.items_values?.find((v) => v.id === cart.product_item_id)?.images?.[0]
//         ) {
//           return cart.items_values.find((v) => v.id === cart.product_item_id)?.images?.[0];
//         } else if (cart?.product_item) {
//           return (
//             cart?.product_item?.images?.[0] ||
//             cart?.product_item?.product?.image_paths?.[0] ||
//             null
//           );
//         } else {
//           return cart?.product?.image_paths?.[0] || cart?.images?.[0] || null;
//         }
//       };

//       // ✅ Helper: get name
//       const getName = () => {
//         return (
//           cart?.name ||
//           cart?.product_item?.product?.name ||
//           cart?.product?.name ||
//           'n/a'
//         );
//       };

//       // ✅ Helper: get variations (color, storage, etc.)
//       const getVariant = () => {
//         if (cart?.product_item?.attributes?.length) {
//           return cart.product_item.attributes
//             .map((attr) => `${attr.attribute_name}: ${attr.attribute_value_name}`)
//             .join(", ");
//         } else if (cart?.color || cart?.storage) {
//           return `${cart.color ? `Color: ${cart.color}` : ""} ${
//             cart.storage ? `Storage: ${cart.storage}` : ""
//           }`.trim();
//         } else {
//           return null;
//         }
//       };

//       const imageSrc = getImage();
//       const name = getName();
//       const variant = getVariant();

//       return (
//         <motion.div
//           key={idx}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: idx * 0.1 }}
//           className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
//         >
//           <div className="relative">
//             {imageSrc ? (
//               <Image
//                 src={imageSrc}
//                 alt={name || "Product image"}
//                 height={60}
//                 width={60}
//                 className="object-contain rounded-xl"
//               />
//             ) : (
//               <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center rounded-xl text-xs text-gray-500">
//                 No Image
//               </div>
//             )}

//             <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">
//               {cart.quantity || 0}
//             </div>
//           </div>

//           <div className="flex-1">
//             <h3 className="font-medium text-sm text-gray-900 line-clamp-2">
//               {name || "No product name available"}
//             </h3>

//             <p className="text-xs text-gray-500 mt-1">
//               {variant || "No color/storage info"}
//             </p>

//             <div className="flex items-center gap-2 mt-2">
//               <button className="p-1 hover:bg-gray-200 rounded">
//                 <Minus size={14} />
//               </button>
//               <span className="text-sm font-medium">{cart.quantity}</span>
//               <button className="p-1 hover:bg-gray-200 rounded">
//                 <Plus size={14} />
//               </button>
//             </div>
//           </div>

//           <div className="text-right">
//             <span className="font-semibold text-gray-900">
//               {cart.price
//                 ? formatPrice(cart.price * cart.quantity)
//                 : "No price"}
//             </span>
//           </div>
//         </motion.div>
//       );
//     })
//   ) : (
//     <div className="text-center text-sm text-gray-500 py-6">
//       🛒 No items in cart
//     </div>
//   )}
// </div>

//                     {/* Coupon Section */}
//                     <motion.div
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.3 }}
//                       className="space-y-4"
//                     >
//                       <div className="flex items-center gap-2">
//                         <Tag size={16} className="text-gray-600" />
//                         <span className="text-sm font-medium">
//                           Have a coupon code?
//                         </span>
//                         <button className="text-sm text-red-500 hover:underline ml-auto">
//                           Close
//                         </button>
//                       </div>
//                       <div className="flex gap-2">
//                         <Input
//                           placeholder="Coupon code"
//                           value={couponCode}
//                           onChange={(e) => setCouponCode(e.target.value)}
//                           className="flex-1"
//                         />
//                         <button
//                           onClick={handleApplyCoupon}
//                           className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-4 py-1 rounded text-sm font-medium"
//                         >
//                           Apply
//                         </button>
//                       </div>

//                       {/* Available Coupons */}
//                       <div className="space-y-3">
//                         <div className="text-sm font-medium text-gray-900">
//                           Available Coupon
//                         </div>
//                         <div className="grid grid-cols-2 gap-3">
//                           {availableCoupons.map((coupon, idx) => (
//                             <motion.div
//                               key={coupon.code}
//                               initial={{ opacity: 0, scale: 0.9 }}
//                               animate={{ opacity: 1, scale: 1 }}
//                               transition={{ delay: 0.4 + idx * 0.1 }}
//                               className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-300"
//                               onClick={() => setAppliedCoupon(coupon)}
//                             >
//                               <div className="flex items-center gap-2 mb-2">
//                                 <input
//                                   type="radio"
//                                   name="coupon"
//                                   checked={appliedCoupon?.code === coupon.code}
//                                   onChange={() => setAppliedCoupon(coupon)}
//                                   className="cursor-pointer"
//                                 />
//                                 <span className="font-bold text-xs text-gray-900">
//                                   {coupon.description}
//                                 </span>
//                               </div>
//                               <div className="text-xs text-gray-600 mb-1">
//                                 {coupon.code}
//                               </div>
//                               <div className="text-xs text-gray-400">
//                                 {coupon.expiry}
//                               </div>
//                             </motion.div>
//                           ))}
//                         </div>
//                       </div>
//                     </motion.div>

//                     {/* Order Summary */}
//                     <motion.div
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.5 }}
//                       className="space-y-3 pt-4 border-t border-gray-200 md:hidden block"
//                     >
//                       <div className="flex justify-between text-sm">
//                         <span className="text-gray-600">Subtotal</span>
//                         <span className="font-semibold text-gray-900">
//                           {formatPrice(cartTotal)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between text-sm">
//                         <span className="text-gray-600">Shipping</span>
//                         <span className="font-semibold text-gray-900">
//                           Flat rate: {formatPrice(shippingCost)}
//                         </span>
//                       </div>
//                       {paymentAmount > 0 && (
//                         <div className="flex justify-between text-sm">
//                           <span className="text-gray-600">Advance Payment</span>
//                           <span className="font-semibold text-red-500">
//                             - {formatPrice(paymentAmount)}
//                           </span>
//                         </div>
//                       )}
//                       {appliedCoupon && (
//                         <div className="flex justify-between text-sm">
//                           <span className="text-gray-600">
//                             Discount ({appliedCoupon.code})
//                           </span>
//                           <span className="font-semibold text-red-500">
//                             -{formatPrice(discount)}
//                           </span>
//                         </div>
//                       )}
//                       <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
//                         <span className="text-gray-900">TOTAL</span>
//                         <span className="text-gray-900">
//                           {paymentAmount
//                             ? formatPrice(finalTotal - paymentAmount)
//                             : formatPrice(finalTotal)}
//                         </span>
//                       </div>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </>
//             )}
//           </AnimatePresence>

//           {/* <motion.div
//                   className="text-xs text-center text-gray-500 mb-2"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.2 }}
//                 >
//                   {paymentType === "initial" ? "Pay a portion now, rest later" : "Complete payment in one go"}
//                 </motion.div> */}
//           <div className="flex flex-col gap-4 w-full mb-4">
//             <div className="relative">
//               {/* Sliding background */}
//               <motion.div
//                 className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)]"
//                 animate={{
//                   x: paymentType === "initial" ? 4 : "calc(100% + 4px)",
//                 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 300,
//                   damping: 30,
//                 }}
//               />
//               <div className="relative flex gap-5">
//                 <motion.button
//                   onClick={() => handleSelect("initial")}
//                   className={`relative z-10 w-1/2 py-2.5 md:py-3 md:px-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
//                     paymentType === "initial"
//                       ? "text-white"
//                       : "text-gray-800 hover:text-gray-800"
//                   }`}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <motion.div
//                     animate={{
//                       scale: paymentType === "initial" ? 1.1 : 1,
//                       rotate: paymentType === "initial" ? [0, -5, 5, 0] : 0,
//                     }}
//                     transition={{
//                       duration: 0.3,
//                       rotate: { duration: 0.5 },
//                     }}
//                   >
//                     <FileText size={18} />
//                   </motion.div>
//                   <span>Pay 300৳ Advance</span>
//                 </motion.button>
//                 <motion.button
//                   onClick={() => handleSelect("full")}
//                   className={`relative z-10 w-1/2 py-2.5 md:py-3 md:px-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
//                     paymentType === "full"
//                       ? "text-white"
//                       : "text-gray-800 hover:text-gray-800"
//                   }`}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <motion.div
//                     animate={{
//                       scale: paymentType === "full" ? 1.1 : 1,
//                       rotate: paymentType === "full" ? [0, -5, 5, 0] : 0,
//                     }}
//                     transition={{
//                       duration: 0.3,
//                       rotate: { duration: 0.5 },
//                     }}
//                   >
//                     <CreditCard size={18} />
//                   </motion.div>
//                   <span>Full Payment</span>
//                 </motion.button>
//               </div>
//             </div>
//           </div>

//           {/* Order Summary */}
//           <Card className="bg-white px-6 rounded-md mb-5 py-6 md:hidden shadow-xs">
//             <div className="flex justify-between text-sm">
//               <span className="text-gray-600">Subtotal</span>
//               <span className="font-semibold text-gray-900">
//                 {formatPrice(cartTotal)}
//               </span>
//             </div>
//             <div className="flex justify-between text-sm">
//               <span className="text-gray-600">Shipping</span>
//               <span className="font-semibold text-gray-900">
//                 Flat rate: {formatPrice(shippingCost)}
//               </span>
//             </div>
//             {paymentAmount > 0 && (
//               <div className="flex justify-between text-sm">
//                 <span className="text-gray-600">Advance Payment</span>
//                 <span className="font-semibold text-red-500">
//                   - {formatPrice(paymentAmount)}
//                 </span>
//               </div>
//             )}
//             {appliedCoupon && (
//               <div className="flex justify-between text-sm">
//                 <span className="text-gray-600">
//                   Discount ({appliedCoupon.code})
//                 </span>
//                 <span className="font-semibold text-red-500">
//                   -{formatPrice(discount)}
//                 </span>
//               </div>
//             )}
//             <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
//               <span className="text-gray-900">TOTAL</span>
//               <span className="text-gray-900">
//                 {paymentAmount
//                   ? formatPrice(finalTotal - paymentAmount)
//                   : formatPrice(finalTotal)}
//               </span>
//             </div>

//             <div className="flex justify-between w-full flex-col">
//               <div>
//                 {/* Additional info with subtle animation */}

//                 <div className="flex items-start  gap-3 mb-4 px-2">
//                   <Checkbox id="terms-2" defaultChecked />
//                   <div className="grid gap-2 text-xs">
//                     <Label htmlFor="terms-2">
//                       Accept{" "}
//                       <Link href="#" className="hover:underline">
//                         terms and conditions.
//                       </Link>
//                     </Label>
//                     {/* <p className="text-muted-foreground text-sm">
//             By clicking this checkbox, you agree to the terms and conditions.
//           </p> */}
//                   </div>
//                 </div>
//                 <button
//                   onClick={handlePlaceOrder}
//                   className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-1 md:py-1.5 rounded-full text-sm md:text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
//                 >
//                   <LuInbox size={18}></LuInbox>
//                   Place order
//                 </button>
//               </div>
//             </div>
//           </Card>
//           {currentStep === "information" && (
//             <Card className="rounded-lg gap-y-1">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <CreditCard className="h-5 w-5" />
//                   Payment Methods
//                 </CardTitle>
//               </CardHeader>
//               {/* Guaranteed Safe Checkout */}
//               <div className="flex flex-col items-center gap-2  relative">
//                 <h1 className="font-medium text-center text-sm text-gray-700 relative top-5 z-50 bg-white px-2">
//                   Guaranteed Safe Checkout
//                 </h1>
//                 <div className="border md:rounded-lg rounded-md p-3 pt-4 mb-3 flex justify-center w-[94%] mx-auto">
//                   <Image
//                     alt="Payment Methods"
//                     width={420}
//                     height={420}
//                     src="/SSLCommerz-Pay-With-logo-All-Size-01.png"
//                   />
//                 </div>
//               </div>
//               <CardContent className="md:px-6 px-2">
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
//                               src={option.logo || noImg}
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
//                 </RadioGroup>
//               </CardContent>
//             </Card>
//           )}
//         </div>

//         {/* Order Summary - Desktop Only */}
//         <div className="space-y-6 sticky top-20 hidden lg:block">
//           {/* Cart Items */}
//           <Card className="pb-5 pt-3.5">
//             <CardHeader className="px-5">
//               <div className="flex items-center gap-1.5">
//                 <Box size={15}></Box>
//                 <h4 className="font-semibold">Products</h4>
//               </div>
//              <div className="flex flex-col items-center justify-between">
//   {cartItems.length > 0 ? (
//     cartItems.map((cart, idx) => {
//       // 🧠 Helper: get image
//       const getImage = () => {
//         if (
//           cart?.product_item_id &&
//           !cart?.bundle_id &&
//           cart.items_values?.find((v) => v.id === cart.product_item_id)?.images?.[0]
//         ) {
//           return cart.items_values.find((v) => v.id === cart.product_item_id)?.images?.[0];
//         } else if (cart?.product_item) {
//           return (
//             cart?.product_item?.images?.[0] ||
//             cart?.product_item?.product?.image_paths?.[0] ||
//             null
//           );
//         } else {
//           return cart?.product?.image_paths?.[0] || cart?.images?.[0] || null;
//         }
//       };

//       // 🧠 Helper: get name
//       const getName = () => {
//         return (
//           cart?.name ||
//           cart?.product_item?.product?.name ||
//           cart?.product?.name ||
//           "No product name available"
//         );
//       };

//       // 🧠 Helper: get price safely
//       const getPrice = () => {
//         if (cart.discounted_id) return getDiscountedPrice(cart);
//         if (cart.discount) {
//           return cart.discount_type === "amount"
//             ? cart.retails_price - cart.discount
//             : cart.retails_price -
//                 (cart.retails_price * cart.discount) / 100;
//         }
//         return cart.retails_price || 0;
//       };

//       const imageSrc = getImage();
//       const name = getName();
//       const price = getPrice();

//       return (
//         <div key={idx} className="flex w-full">
//           <div className="flex items-center justify-between gap-3 mt-2 flex-1">
//             {/* 🖼 Product Image */}
//             <div className="relative inline-block">
//               {imageSrc ? (
//                 <Image
//                   src={imageSrc}
//                   alt={name}
//                   height={60}
//                   width={60}
//                   className="object-contain rounded-xl"
//                 />
//               ) : (
//                 <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center rounded-xl text-[10px] text-gray-500">
//                   No Image
//                 </div>
//               )}

//               {/* 🔵 Quantity Badge */}
//               <div className="absolute top-1 right-1 transform translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[9px] font-semibold w-4 h-4 flex items-center justify-center rounded-full">
//                 {cart.quantity}
//               </div>
//             </div>

//             {/* 🏷 Product Name + Price */}
//             <div>
//               <span className="font-medium text-black text-sm line-clamp-2">
//                 {name}
//               </span>
//               <span className="font-bold text-base block">
//                 {price > 0 ? formatPrice(price) : "No price"}
//               </span>
//             </div>

//             {/* Quantity & Remove Buttons */}
//             <div key={idx} className="flex items-center gap-1.5">
//               <div className="flex items-center border rounded-full bg-slate-100 px-3 py-1.5">
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-6 w-6 cursor-pointer bg-white p-2 rounded-full"
//                   onClick={() => handleDecrementQuantity(cart.id)}
//                   disabled={cart.quantity <= 1}
//                 >
//                   <Minus size={5} />
//                 </Button>
//                 <span className="w-8 text-center text-xs font-medium">
//                   {cart.quantity}
//                 </span>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-6 w-6 cursor-pointer bg-white p-2 rounded-full"
//                   onClick={() => handleIncrementQuantity(cart.id)}
//                 >
//                   <Plus size={5} />
//                 </Button>
//               </div>

//               <div
//                 onClick={() =>
//                   handleRemoveFromCart(
//                     cart.product_item_id ? cart.product_item_id : cart.id
//                   )
//                 }
//                 className="flex justify-center hover:rotate-90 cursor-pointer transition duration-300 items-center w-7 h-7 hover:scale-110 p-1 rounded-full border border-red-500"
//               >
//                 <RxCross2 size={20} color="red" />
//               </div>
//             </div>
//           </div>
//         </div>
//       );
//     })
//   ) : (
//     <div className="text-center text-sm text-gray-500 py-6">
//       🛒 No items in cart
//     </div>
//   )}
// </div>

//             </CardHeader>
//           </Card>

//           {/* Coupon Section */}
//           <Card
//             onClick={() => setIsOpen(!isOpen)}
//             className="cursor-pointer pt-0"
//           >
//             <CardContent className="pt-6">
//               <div className="flex items-center justify-between">
//                 <div className="flex justify-between items-center gap-2 text-sm font-medium">
//                   <Tag size={15} />
//                   <span>Have a coupon code?</span>
//                 </div>
//                 {/* Arrow Icon with rotation */}
//                 {/* <motion.div
//               animate={{ rotate: isOpen ? 180 : 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <ChevronDown size={18} />
//             </motion.div> */}
//                 <div>
//                   <ChevronDown
//                     size={18}
//                     className={`transform transition-transform duration-300 ${
//                       isOpen ? "rotate-180" : "rotate-0"
//                     }`}
//                   />
//                 </div>
//               </div>

//               <AnimatePresence initial={false}>
//                 {isOpen && (
//                   <motion.div
//                     key="coupon-content"
//                     initial={{ height: 0, opacity: 0 }}
//                     animate={{ height: "auto", opacity: 1 }}
//                     exit={{ height: 0, opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <div className="flex gap-1.5 mb-4 mt-4">
//                       <Input
//                         placeholder="Coupon code"
//                         value={couponCode}
//                         onChange={(e) => setCouponCode(e.target.value)}
//                         className="flex-1 border border-blue-800/70 rounded-l-full pl-5 py-4"
//                       />
//                       <button
//                         onClick={handleApplyCoupon}
//                         className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white pl-4 pr-5 py-0.5 rounded-r-full text-sm font-medium cursor-pointer hover:scale-105 transition"
//                       >
//                         Apply
//                       </button>
//                     </div>

//                     {/* Available Coupons */}
//                     <div className="space-y-2">
//                       <div className="text-sm font-medium">
//                         Available Coupon
//                       </div>
//                       <div className="flex gap-2 flex-wrap">
//                         {availableCoupons.map((coupon: any) => (
//                           <div
//                             key={coupon.code}
//                             className="border rounded-sm border-gray-200 p-3 flex-1 min-w-[150px]"
//                           >
//                             <div className="flex items-center gap-2 mb-1">
//                               <input
//                                 className="cursor-pointer"
//                                 type="radio"
//                                 name="coupon"
//                                 checked={appliedCoupon?.code === coupon.code}
//                                 onChange={() => setAppliedCoupon(coupon)}
//                               />
//                               <span className="font-bold text-xs">
//                                 {coupon.description}
//                               </span>
//                             </div>
//                             <div className="text-xs text-gray-500 mb-1">
//                               {coupon.code}
//                             </div>
//                             <div className="text-xs text-gray-400">
//                               {coupon.expiry}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </CardContent>
//           </Card>

//           {/* order note */}
//           <Card className="bg-white border border-gray-200 pb-0">
//             {/* Header (clickable) */}
//             <div
//               className="flex items-center justify-between cursor-pointer px-6"
//               onClick={() => setIsOpen2(!isOpen2)}
//             >
//               <div className="flex items-center gap-2">
//                 <NotebookPen size={18} />
//                 <span className="font-medium text-sm">
//                   Order Note (optional)
//                 </span>
//               </div>
//               <ChevronDown
//                 size={18}
//                 className={`transform transition-transform duration-300 ${
//                   isOpen2 ? "rotate-180" : "rotate-0"
//                 }`}
//               />
//             </div>

//             {/* Collapsible content */}
//             <div
//               className={`transition-all duration-300 overflow-hidden ${
//                 isOpen2 ? "max-h-[300px] px-6" : "max-h-0 px-6"
//               }`}
//             >
//               <CardContent className="pt-0 px-0 mb-4">
//                 <Textarea
//                   className="rounded-sm shadow-none"
//                   placeholder="Notes about your order, e.g. special notes for delivery."
//                   value={formData.orderNotes}
//                   onChange={(e) =>
//                     handleInputChange("orderNotes", e.target.value)
//                   }
//                   rows={4}
//                 />
//               </CardContent>
//             </div>
//           </Card>

//           {/* Order Total */}
//           <Card className="pt-0">
//             <CardContent className="pt-6 space-y-3">
//               <div className="flex justify-between">
//                 <span>Subtotal</span>
//                 <span className="font-semibold">{formatPrice(cartTotal)}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Shipping</span>
//                 <span className="font-semibold">
//                   BDT{" "}
//                   {selectedShipping
//                     ? selectedShipping.price
//                     : "Flat rate: $19.00"}
//                 </span>
//               </div>
//               {paymentAmount ? (
//                 <div className="flex justify-between">
//                   <span>Advance Payment</span>
//                   <span className="font-semibold text-red-500">
//                     - BDT {paymentAmount ? paymentAmount : ""}
//                   </span>
//                 </div>
//               ) : (
//                 ""
//               )}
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
//                 {paymentAmount ? (
//                   <span>{formatPrice(finalTotal - paymentAmount)}</span>
//                 ) : (
//                   <span>{formatPrice(finalTotal)}</span>
//                 )}
//               </div>
//             </CardContent>
//           </Card>

//           <div className="flex justify-between w-full flex-col">
//             <div>
//               {/* Additional info with subtle animation */}

//               <div className="flex items-start gap-3 mb-4 px-2">
//                 <Checkbox id="terms-2" defaultChecked />
//                 <div className="grid gap-2">
//                   <Label htmlFor="terms-2">
//                     By clicking this checkbox, you agree to the{" "}
//                     <Link href="#" className="text-blue-600 hover:underline">
//                       terms and conditions.
//                     </Link>
//                   </Label>
//                   {/* <p className="text-muted-foreground text-sm">
//             By clicking this checkbox, you agree to the terms and conditions.
//           </p> */}
//                 </div>
//               </div>
//               <button
//                 onClick={handlePlaceOrder}
//                 className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-1 md:py-1.5 rounded-full text-sm md:text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
//               >
//                 <LuInbox size={18}></LuInbox>
//                 Place order
//               </button>
//             </div>
//           </div>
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
//                   <ShoppingBag size={20} color="#0c23f4"></ShoppingBag>
//                 </button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client"
import { useState, useEffect, useRef } from "react"
import { LuInbox } from "react-icons/lu"
import type React from "react"
import { RxCross2 } from "react-icons/rx"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatePresence, motion } from "framer-motion"
import { FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { loadCartFromStorage, clearCart } from "@/store/slices/cartSlice"
import { formatPrice } from "@/lib/utils"
import { CreditCard, MapPin, NotebookPen, Tag, Box, ShoppingBag, ChevronDown, X, Minus, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { IoIosArrowForward } from "react-icons/io"
import { Button } from "@/components/ui/button"
import { useCartActions } from "@/hooks/useCartActions"
import { Checkbox } from "@/components/ui/checkbox"
import axios from "axios"
import { noImage } from "@/app/(products)/products/[id]/layout"
import { useSession } from "next-auth/react"

export default function CheckoutPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartItemCount = useAppSelector((state) => state.cart.itemCount)
  const [mounted, setMounted] = useState(false)
  const [currentStep, setCurrentStep] = useState("information")
  const [shippingMethod, setShippingMethod] = useState("flat-rate")
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [deliveryCharge, setDeliveryCharge] = useState(0)

  // Mobile cart drawer state
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false)

  const [paymentType, setPaymentType] = useState("full")
  const [paymentAmount, setPaymentAmount] = useState(0)

  const handleSelect = (type) => {
    setPaymentType(type)
    setPaymentAmount(type === "initial" ? 300 : 0)
  }

  // Form data
  const [formData, setFormData] = useState({
    fullName: "",
    country: "Bangladesh",
    address: "",
    area: "",
    phone: "",
    email: "",
    orderNotes: "",
  })

  // Shipping options
  const shippingOptions = [
    { id: "flat-rate", name: "Flat rate", price: 70, description: "$19.00" },
    {
      id: "local-pickup",
      name: "Local pickup",
      price: 1500,
      description: "$15.00",
    },
  ]

  // Payment options
  const paymentOptions = [
    {
      id: "cod",
      name: "Cash on Delivery",
      description: "Pay with cash upon delivery.",
      logo: "/cod.png",
      deliveryCharge: 250,
    },
    {
      id: "bkash",
      name: "bKash",
      description: "Pay securely using your bKash account.",
      logo: "/bksh.png",
      deliveryCharge: 250,
    },
    {
      id: "nagad",
      name: "Nagad",
      description: "Pay easily through Nagad mobile banking.",
      logo: "/nagad.png",
      deliveryCharge: 250,
    },
    {
      id: "sslcommerz",
      name: "SSLCommerz",
      description: "Pay using cards, mobile banking, or internet banking through SSLCommerz.",
      logo: "/ssl.png",
    },
  ]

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
  ]

  const { handleIncrementQuantity, handleDecrementQuantity, handleRemoveFromCart } = useCartActions()

  const selectedShipping = shippingOptions.find((option) => option.id === shippingMethod)
  const shippingCost = selectedShipping?.price || 0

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

  const shippingThreshold = 4900
  const shippingFee = subtotal >= shippingThreshold ? 0 : 70
  const discount = calculateDiscount()
  const finalTotal = subtotal + shippingFee - discount

  useEffect(() => {
    setMounted(true)
    dispatch(loadCartFromStorage())
  }, [dispatch])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const [coupons, setCoupons] = useState([]);
      const [loading, setLoading] = useState(true);
    
      console.log('coupons---',coupons);
    
         const { data: session, status } = useSession();
  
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


  const handleContinueToShipping = () => {
    if (!formData.fullName || !formData.address || !formData.phone) {
      toast.error("Please fill in all required fields")
      return
    }
    setCurrentStep("shipping")
  }

  const handleContinueToPayment = () => {
    setCurrentStep("payment")
  }

  const handlePlaceOrder = async () => {
    if (!formData.fullName && !formData.phone && !formData.address && !formData.area) {
      toast.error("Add * marked information first")
      return
    }

   
    const payload = {
      pay_mode: "Cash",
      paid_amount: subtotal,
      sub_total: subtotal,
      vat: 0,
      tax: 0,
      discount: "",
      coupon_code: "",
      product: cartItems.map((item) => {
        if (item.product_item_id) {
          return {
            product_id: item.id,
            qty: 1,
            price: item.discounted_id
              ? getDiscountedPrice(item)
              : item.product
                ? item?.discount_type === "percentage"
                  ? item.product.retails_price -
                    (item.product.retails_price * Number.parseInt(item.discount_value)) / 100
                  : item.product.retails_price - Number.parseInt(item.discount_value)
                : item.product_item
                  ? item?.discount_type === "percentage"
                    ? Number.parseInt(item.product_item.sell_price) -
                      (Number.parseInt(item.product_item.sell_price) * Number.parseInt(item.discount_value)) / 100
                    : Number.parseInt(item.product_item.sell_price) - Number.parseInt(item.discount_value)
                  : item.retails_price,
            mode: 1,
            size: 1,
            sales_id: 3,
            product_item_id: item.product_item_id,
          }
        } else {
          return {
            product_id: item.id,
            qty: item.quantity,
            price: item.discounted_id
              ? getDiscountedPrice(item)
              : item.product
                ? item?.discount_type === "percentage"
                  ? item.product.retails_price -
                    (item.product.retails_price * Number.parseInt(item.discount_value)) / 100
                  : item.product.retails_price - Number.parseInt(item.discount_value)
                : item.product_item
                  ? item?.discount_type === "percentage"
                    ? Number.parseInt(item.product_item.sell_price) -
                      (Number.parseInt(item.product_item.sell_price) * Number.parseInt(item.discount_value)) / 100
                    : Number.parseInt(item.product_item.sell_price) - Number.parseInt(item.discount_value)
                  : item.retails_price,
            mode: 1,
            size: 1,
            sales_id: 3,
          }
        }
      }),
      delivery_method_id: 1,
      delivery_note: formData.orderNotes,
      email: formData.email,
      delivery_info_id: 1,
      delivery_customer_name: formData.fullName,
      delivery_customer_address: formData.address,
      delivery_customer_phone: formData.phone,
      delivery_fee: 70,
      payment_method: [
        {
          payment_type_category_id: 392,
          payment_type_id: 448,
          payment_amount: subtotal,
        },
      ],
      variants: [],
      imeis: [],
      created_at: "",
      customer_id: "",
      customer_name: formData.fullName,
      customer_phone: formData.phone,
      sales_id: 215,
      user_id: 215,
      wholeseller_id: null,
      status: 3,
    }
    console.log(payload);

    // return

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API}/public/ecommerce-sales-with-check`, payload)
      if (res.data?.data?.invoice_id) {
        toast.success("Order placed successfully!")
        dispatch(clearCart())
       
          router.push(`/order-success/${res.data.data.invoice_id}`)
        
      }
    } catch (error) {
      toast.error("Failed to place order. Please try again.")
    }
  }

  const [otp, setOtp] = useState(Array(4).fill(""))
  const [showModal, setShowModal] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const sanitizeBDPhoneNumber = (input: string): string | null => {
    const allowedChars = /^[\d\s\-+()]+$/
    if (!allowedChars.test(input)) {
      return null
    }
    const digitsOnly = input.replace(/\D/g, "")
    let normalized = digitsOnly
    if (normalized.startsWith("8801")) {
      normalized = "0" + normalized.slice(3)
    } else if (normalized.startsWith("88") && normalized[2] === "0") {
      normalized = normalized.slice(2)
    }
    return /^01[3-9]\d{8}$/.test(normalized) ? normalized : null
  }

  useEffect(() => {
    const cleanedNumber = sanitizeBDPhoneNumber(formData.phone)

    if (!cleanedNumber) {
      return
    }
    const handleGetOtp = async (phone_number: string, otp_code: string | null = null) => {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API}/public/verify-phone-otp`, {
        phone: phone_number,
        user_id: process.env.NEXT_PUBLIC_USER_ID,
        otp_code,
      })
      console.log(res.data)
      return res.data
    }
    handleGetOtp(cleanedNumber)
  }, [formData.phone])

  const handleOTPChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
    if (!/^\d*$/.test(value)) return
    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus()
    }

    if (newOtp.every((digit) => digit !== "")) {
      setTimeout(() => {
        handleOTPSubmit()
        setShowModal(false)
        toast.success("OTP Verified!")
      }, 300)
    }
  }

  useEffect(() => {
    if (showModal) {
      setOtp(["", "", "", ""])
    }
  }, [showModal])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const [isOpen, setIsOpen] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)

  const handleOTPSubmit = () => {
    const otpCode = otp.join("")
    console.log("OTP Submitted:", otpCode)
    setShowModal(false)
  }

  const [seconds, setSeconds] = useState(20)
  const [isTimerActive, setIsTimerActive] = useState(true)

  useEffect(() => {
    let timer
    if (isTimerActive && seconds > 0) {
      timer = setTimeout(() => {
        setSeconds((prev) => prev - 1)
      }, 1000)
    }
    if (seconds === 0) {
      setIsTimerActive(false)
    }
    return () => clearTimeout(timer)
  }, [seconds, isTimerActive])

  const handleResend = () => {
    console.log("Resend Code Triggered")
    setSeconds(20)
    setIsTimerActive(true)
  }

  useEffect(() => {
    if (paymentType === "initial") {
      toast.success("Pay a portion now, rest later")
    }
  }, [paymentType])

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
    )
  }

  return (
    <div className="md:w-10/12 w-11/12 mx-auto py-8 poppins">
      {/* Progress Steps */}
      <div className="md:px-0 px-4">
        <Link href="/" className="mb-5">
          <Image alt="logo" width={150} height={150} src="/gadcheap-02.png"></Image>
        </Link>
        <div className="flex items-center md:justify-center gap-4 mb-5 md:mt-0 mt-5 font-medium text-sm">
          <Link href="/">
            <h4>Home</h4>
          </Link>
          <IoIosArrowForward></IoIosArrowForward>
          <Link href="/cart">
            <h4>Cart</h4>
          </Link>
          <IoIosArrowForward></IoIosArrowForward>
          <h4 className="font-bold">Checkout</h4>
          <IoIosArrowForward></IoIosArrowForward>
          <h4>Success</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-x-16">
        {/* Checkout Form */}
        <div className="space-y-8">
          {currentStep === "information" && (
            <Card className="bg-white rounded-lg shadow-xs border border-gray-200 mb-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="fullName">
                      Name<span className="text-red-500">*</span>
                    </Label>
                    <Input
                      className="rounded-sm py-5"
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="phone">
                      Phone <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        className="rounded-sm py-5"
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
                        disabled={status === "authenticated"}
                        onClick={() => {
                          const cleaned = sanitizeBDPhoneNumber(formData.phone)
                          if (cleaned) {
                            setShowModal(true)
                          } else {
                            toast.error("Invalid phone number format!")
                          }
                        }}
                        className={`absolute right-2 top-1/2 -translate-y-1/2     ${
                          sanitizeBDPhoneNumber(formData.phone) && status === "authenticated"
                            ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] hover:bg-blue-700 cursor-pointer"
                            : "bg-gray-300 cursor-not-allowed"
                        }     text-white text-xs px-3 py-1.5 font-medium rounded-sm transition`}
                      >
                        Verify
                      </button>
                    </div>
                    {/* OTP Modal */}
                    <Dialog open={showModal} onOpenChange={setShowModal}>
                      <DialogContent className="sm:max-w-sm text-center">
                        <DialogHeader>
                          <DialogTitle className="text-center text-2xl font-bold">Verify Your Phone</DialogTitle>
                        </DialogHeader>
                        <p className="text-sm mb-4">
                          Enter the 4-digit OTP sent to phone number ending is +8801***{formData.phone.slice(8, 11)}
                        </p>
                        <div className="flex justify-center gap-2 my-8 mb-14">
                          {otp.map((digit, index) => (
                            <Input
                              key={index}
                              type="text"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => handleOTPChange(index, e.target.value)}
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
                        <div className="text-center text-sm poppins">
                          {isTimerActive ? (
                            <p className="text-gray-800 font-medium">
                              Resend code in:{" "}
                              <span className="font-semibold">00:{seconds < 10 ? `0${seconds}` : seconds}s</span>
                            </p>
                          ) : (
                            <button onClick={handleResend} className="text-gray-800 font-medium">
                              Didn&apos;t get a code?{" "}
                              <Link className="font-semibold hover:underline" href="#">
                                Resend it
                              </Link>
                            </button>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="address">
                    Full Address<span className="text-red-500">*</span>
                  </Label>
                  <Input
                    className="rounded-sm py-5"
                    id="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="address">
                    Delivery area<span className="text-red-500">*</span>
                  </Label>
                  <Input
                    className="rounded-sm py-5"
                    id="area"
                    placeholder="Search area"
                    value={formData.area}
                    onChange={(e) => handleInputChange("area", e.target.value)}
                    required
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Mobile Cart Summary Toggle */}
          <div className="lg:hidden my-4">
            <div
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-gray-600" />
                <span className="font-medium text-gray-800">Your Order</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-gray-800">
                  {paymentAmount ? formatPrice(finalTotal - paymentAmount) : formatPrice(finalTotal)}
                </span>
                <ChevronDown size={20} className="text-gray-600" />
              </div>
            </div>
          </div>

          {/* Mobile Bottom Drawer with Framer Motion */}
          <AnimatePresence>
            {isMobileDrawerOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="fixed inset-0 bg-black/50 z-[9998] lg:hidden backdrop-blur-sm"
                  onClick={() => setIsMobileDrawerOpen(false)}
                />

                {/* Drawer */}
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{
                    type: "spring",
                    damping: 25,
                    stiffness: 200,
                    duration: 0.4,
                  }}
                  className="fixed -bottom-8 left-0 right-0 bg-white z-[9999] lg:hidden max-h-[90vh] rounded-t-xl shadow-2xl"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white rounded-t-xl">
                    <h2 className="text-lg font-semibold text-gray-900">YOUR ORDER</h2>
                    <button onClick={() => setIsMobileDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                      <X size={20} className="text-gray-600" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-6 max-h-[calc(90vh-80px)]">
                    {/* Cart Items */}
                    <div className="space-y-4">
                      {cartItems.length > 0 ? (
                        cartItems.map((cart, idx) => {
                          const getImage = () => {
                            if (
                              cart?.product_item_id &&
                              !cart?.bundle_id &&
                              cart.items_values?.find((v) => v.id === cart.product_item_id)?.images?.[0]
                            ) {
                              return cart.items_values.find((v) => v.id === cart.product_item_id)?.images?.[0]
                            } else if (cart?.product_item) {
                              return (
                                cart?.product_item?.images?.[0] || cart?.product_item?.product?.image_paths?.[0] || null
                              )
                            } else {
                              return cart?.product?.image_paths?.[0] || cart?.images?.[0] || null
                            }
                          }

                          const getName = () => {
                            return cart?.name || cart?.product_item?.product?.name || cart?.product?.name || "n/a"
                          }

                          const getVariant = () => {
                            if (cart?.product_item?.attributes?.length) {
                              return cart.product_item.attributes
                                .map((attr) => `${attr.attribute_name}: ${attr.attribute_value_name}`)
                                .join(", ")
                            } else if (cart?.color || cart?.storage) {
                              return `${cart.color ? `Color: ${cart.color}` : ""} ${
                                cart.storage ? `Storage: ${cart.storage}` : ""
                              }`.trim()
                            } else {
                              return null
                            }
                          }

                          const imageSrc = getImage()
                          const name = getName()
                          const variant = getVariant()

                          return (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                            >
                              <div className="relative">
                                {imageSrc ? (
                                  <Image
                                    src={imageSrc || noImage}
                                    alt={name || "Product image"}
                                    height={60}
                                    width={60}
                                    className="object-contain rounded-xl"
                                  />
                                ) : (
                                  <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center rounded-xl text-xs text-gray-500">
                                    No Image
                                  </div>
                                )}

                                <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">
                                  {cart.quantity || 0}
                                </div>
                              </div>

                              <div className="flex-1">
                                <h3 className="font-medium text-sm text-gray-900 line-clamp-2">
                                  {name || "No product name available"}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1">{variant || "No color/storage info"}</p>

                                <div className="flex items-center gap-2 mt-2">
                                  <button
                                    onClick={() => handleDecrementQuantity(cart.id)}
                                    disabled={cart.quantity <= 1 || cart.bundle_id}
                                    className="p-1 hover:bg-gray-200 rounded disabled:opacity-50"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="text-sm font-medium">{cart.quantity}</span>
                                  <button
                                    onClick={() => handleIncrementQuantity(cart.id)}
                                    disabled={cart.current_stock <= cart.quantity || cart.bundle_id}
                                    className="p-1 hover:bg-gray-200 rounded disabled:opacity-50"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="font-semibold text-gray-900">
                                  {formatPrice(
                                    (cart.discounted_id
                                      ? getDiscountedPrice(cart)
                                      : cart.product
                                        ? cart?.discount_type === "percentage"
                                          ? cart.product.retails_price -
                                            (cart.product.retails_price * Number.parseInt(cart.discount_value)) / 100
                                          : cart.product.retails_price - Number.parseInt(cart.discount_value)
                                        : cart.product_item
                                          ? cart?.discount_type === "percentage"
                                            ? Number.parseInt(cart.product_item.sell_price) -
                                              (Number.parseInt(cart.product_item.sell_price) *
                                                Number.parseInt(cart.discount_value)) /
                                                100
                                            : Number.parseInt(cart.product_item.sell_price) -
                                              Number.parseInt(cart.discount_value)
                                          : cart.retails_price) * cart.quantity,
                                  )}
                                </span>
                              </div>
                            </motion.div>
                          )
                        })
                      ) : (
                        <div className="text-center text-sm text-gray-500 py-6">🛒 No items in cart</div>
                      )}
                    </div>

                    {/* Coupon Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2">
                        <Tag size={16} className="text-gray-600" />
                        <span className="text-sm font-medium">Have a coupon code?</span>
                        <button className="text-sm text-red-500 hover:underline ml-auto">Close</button>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Coupon code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-4 py-1 rounded text-sm font-medium"
                        >
                          Apply
                        </button>
                      </div>

                      {/* Available Coupons */}
                      <div className="space-y-3">
                        <div className="text-sm font-medium text-gray-900">Available Coupon</div>
                        <div className="grid grid-cols-2 gap-3">
                          {coupons.map((coupon, idx) => (
                            <motion.div
                              key={coupon.coupon_id}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 + idx * 0.1 }}
                              className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-300"
                              onClick={() => setAppliedCoupon(coupon)}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <input
                                  type="radio"
                                  name="coupon"
                                  checked={appliedCoupon?.coupon_code === coupon.coupon_code}
                                  onChange={() => setAppliedCoupon(coupon)}
                                  className="cursor-pointer"
                                />
                                <span className="font-bold text-xs text-gray-900">{coupon.coupon_code}</span>
                              </div>
                              <div className="text-xs text-gray-600 mb-1">{coupon.coupon_name}</div>
                              <div className="text-xs text-gray-400">{new Date(coupon.expire_date).toLocaleDateString()}</div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>

                    {/* Order Summary */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-3 pt-4 border-t border-gray-200 md:hidden block"
                    >
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Shipping</span>
                        <span className="font-semibold text-gray-900">Flat rate: {formatPrice(shippingFee)}</span>
                      </div>
                      {paymentAmount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Advance Payment</span>
                          <span className="font-semibold text-red-500">- {formatPrice(paymentAmount)}</span>
                        </div>
                      )}
                      {appliedCoupon && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Discount ({appliedCoupon.code})</span>
                          <span className="font-semibold text-red-500">-{formatPrice(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                        <span className="text-gray-900">TOTAL</span>
                        <span className="text-gray-900">
                          {paymentAmount ? formatPrice(finalTotal - paymentAmount) : formatPrice(finalTotal)}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div className="flex flex-col gap-4 w-full mb-4">
            <div className="relative">
              {/* Sliding background */}
              <motion.div
                className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)]"
                animate={{
                  x: paymentType === "initial" ? 4 : "calc(100% + 4px)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
              />
              <div className="relative flex gap-5">
                <motion.button
                  onClick={() => handleSelect("initial")}
                  className={`relative z-10 w-1/2 py-2.5 md:py-3 md:px-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    paymentType === "initial" ? "text-white" : "text-gray-800 hover:text-gray-800"
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    animate={{
                      scale: paymentType === "initial" ? 1.1 : 1,
                      rotate: paymentType === "initial" ? [0, -5, 5, 0] : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      rotate: { duration: 0.5 },
                    }}
                  >
                    <FileText size={18} />
                  </motion.div>
                  <span>Pay 300৳ Advance</span>
                </motion.button>
                <motion.button
                  onClick={() => handleSelect("full")}
                  className={`relative z-10 w-1/2 py-2.5 md:py-3 md:px-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    paymentType === "full" ? "text-white" : "text-gray-800 hover:text-gray-800"
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    animate={{
                      scale: paymentType === "full" ? 1.1 : 1,
                      rotate: paymentType === "full" ? [0, -5, 5, 0] : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      rotate: { duration: 0.5 },
                    }}
                  >
                    <CreditCard size={18} />
                  </motion.div>
                  <span>Full Payment</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <Card className="bg-white px-6 rounded-md mb-5 py-6 md:hidden shadow-xs">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="font-semibold text-gray-900">Flat rate: {formatPrice(shippingFee)}</span>
            </div>
            {paymentAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Advance Payment</span>
                <span className="font-semibold text-red-500">- {formatPrice(paymentAmount)}</span>
              </div>
            )}
            {appliedCoupon && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Discount ({appliedCoupon.code})</span>
                <span className="font-semibold text-red-500">-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
              <span className="text-gray-900">TOTAL</span>
              <span className="text-gray-900">
                {paymentAmount ? formatPrice(finalTotal - paymentAmount) : formatPrice(finalTotal)}
              </span>
            </div>

            <div className="flex justify-between w-full flex-col">
              <div>
                <div className="flex items-start  gap-3 mb-4 px-2">
                  <Checkbox id="terms-2" defaultChecked />
                  <div className="grid gap-2 text-xs">
                    <Label htmlFor="terms-2">
                      Accept{" "}
                      <Link href="#" className="hover:underline">
                        terms and conditions.
                      </Link>
                    </Label>
                  </div>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-1 md:py-1.5 rounded-full text-sm md:text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
                >
                  <LuInbox size={18}></LuInbox>
                  Place order
                </button>
              </div>
            </div>
          </Card>
          {currentStep === "information" && (
            <Card className="rounded-lg gap-y-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </CardTitle>
              </CardHeader>
              {/* Guaranteed Safe Checkout */}
              <div className="flex flex-col items-center gap-2  relative">
                <h1 className="font-medium text-center text-sm text-gray-700 relative top-5 z-50 bg-white px-2">
                  Guaranteed Safe Checkout
                </h1>
                <div className="border md:rounded-lg rounded-md p-3 pt-4 mb-3 flex justify-center w-[94%] mx-auto">
                  <Image
                    alt="Payment Methods"
                    width={420}
                    height={420}
                    src="/SSLCommerz-Pay-With-logo-All-Size-01.png"
                  />
                </div>
              </div>
              <CardContent className="md:px-6 px-2">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  {paymentOptions.map((option) => (
                    <div key={option.id} className="border rounded-sm overflow-hidden transition-all duration-300">
                      <div className="flex items-center space-x-2 p-3.5">
                        <RadioGroupItem className="cursor-pointer" value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className="flex-1 cursor-pointer flex items-center justify-between">
                          <span>{option.name}</span>
                          {option.logo && (
                            <Image src={option.logo || "/placeholder.svg"} alt={option.name} width={20} height={20} />
                          )}
                        </Label>
                      </div>
                      {/* Animated expanding section */}
                      <div
                        className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50 px-4 text-sm text-gray-600 ${
                          paymentMethod === option.id ? "max-h-40 pb-4 pt-3" : "max-h-0"
                        }`}
                      >
                        <p>{option.description}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary - Desktop Only */}
        <div className="space-y-6 sticky top-20 hidden lg:block">
          {/* Cart Items */}
          <Card className="pb-5 pt-3.5">
            <CardHeader className="px-5">
              <div className="flex items-center gap-1.5">
                <Box size={15}></Box>
                <h4 className="font-semibold">Products</h4>
              </div>
              <div className="flex flex-col items-center justify-between">
                {cartItems.length > 0 ? (
                  cartItems.map((cart, idx) => {
                    const getImage = () => {
                      if (
                        cart?.product_item_id &&
                        !cart?.bundle_id &&
                        cart.items_values?.find((v) => v.id === cart.product_item_id)?.images?.[0]
                      ) {
                        return cart.items_values.find((v) => v.id === cart.product_item_id)?.images?.[0]
                      } else if (cart?.product_item) {
                        return cart?.product_item?.images?.[0] || cart?.product_item?.product?.image_paths?.[0] || null
                      } else {
                        return cart?.product?.image_paths?.[0] || cart?.images?.[0] || null
                      }
                    }

                    const getName = () => {
                      return (
                        cart?.name ||
                        cart?.product_item?.product?.name ||
                        cart?.product?.name ||
                        "No product name available"
                      )
                    }

                    const getPrice = () => {
                      if (cart.discounted_id) return getDiscountedPrice(cart)
                      if (cart.product) {
                        return cart?.discount_type === "percentage"
                          ? cart.product.retails_price -
                              (cart.product.retails_price * Number.parseInt(cart.discount_value)) / 100
                          : cart.product.retails_price - Number.parseInt(cart.discount_value)
                      }
                      if (cart.product_item) {
                        return cart?.discount_type === "percentage"
                          ? Number.parseInt(cart.product_item.sell_price) -
                              (Number.parseInt(cart.product_item.sell_price) * Number.parseInt(cart.discount_value)) /
                                100
                          : Number.parseInt(cart.product_item.sell_price) - Number.parseInt(cart.discount_value)
                      }
                      return cart.retails_price || 0
                    }

                    const imageSrc = getImage()
                    const name = getName()
                    const price = getPrice()

                    return (
                      <div key={idx} className="flex w-full">
                        <div className="flex items-center justify-between gap-3 mt-2 flex-1">
                         <div className="flex items-center gap-2.5">
                           {/* Product Image */}
                          <div className="relative inline-block">
                            {imageSrc ? (
                              <Image
                                src={imageSrc || noImg}
                                alt={name}
                                height={60}
                                width={60}
                                className="object-contain rounded-xl"
                              />
                            ) : (
                              <div className="w-[60px] h-[60px] bg-gray-200 flex items-center justify-center rounded-xl text-[10px] text-gray-500">
                                No Image
                              </div>
                            )}

                            {/* Quantity Badge */}
                            <div className="absolute top-1 right-1 transform translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[9px] font-semibold w-4 h-4 flex items-center justify-center rounded-full">
                              {cart.quantity}
                            </div>
                          </div>

                          {/* Product Name + Price */}
                          <div>
                            <span className="font-medium text-black text-sm line-clamp-2">{name}</span>
                            <span className="font-bold text-base block">
                              {price > 0 ? formatPrice(price) : "No price"}
                            </span>
                          </div>
                         </div>

                          {/* Quantity & Remove Buttons */}
                          <div key={idx} className="flex items-center gap-1.5">
                            <div className="flex items-center border rounded-full bg-slate-100 px-3 py-1.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 cursor-pointer bg-white p-2 rounded-full"
                                onClick={() => handleDecrementQuantity(cart.id)}
                                disabled={cart.quantity <= 1 || cart.bundle_id}
                              >
                                <Minus size={5} />
                              </Button>
                              <span className="w-8 text-center text-xs font-medium">{cart.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 cursor-pointer bg-white p-2 rounded-full"
                                onClick={() => handleIncrementQuantity(cart.id)}
                                disabled={cart.current_stock <= cart.quantity || cart.bundle_id}
                              >
                                <Plus size={5} />
                              </Button>
                            </div>

                            <div
                              onClick={() =>
                                handleRemoveFromCart(cart.product_item_id ? cart.product_item_id : cart.id)
                              }
                              className="flex justify-center hover:rotate-90 cursor-pointer transition duration-300 items-center w-7 h-7 hover:scale-110 p-1 rounded-full border border-red-500"
                            >
                              <RxCross2 size={20} color="red" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div className="text-center text-sm text-gray-500 py-6">🛒 No items in cart</div>
                )}
              </div>
            </CardHeader>
          </Card>

          {/* Coupon Section */}
          <Card onClick={() => setIsOpen(!isOpen)} className="cursor-pointer pt-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex justify-between items-center gap-2 text-sm font-medium">
                  <Tag size={15} />
                  <span>Have a coupon code?</span>
                </div>
                <div>
                  <ChevronDown
                    size={18}
                    className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
                  />
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="coupon-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex gap-1.5 mb-4 mt-4">
                      <Input
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 border border-blue-800/70 rounded-l-full pl-5 py-4"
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
                      <div className="flex gap-2 flex-wrap">
                        {coupons.map((coupon: any) => (
                          <div key={coupon.code} className="border rounded-sm border-gray-200 p-3 flex-1 min-w-[150px]">
                            <div className="flex items-center gap-2 mb-1">
                              <input
                                className="cursor-pointer"
                                type="radio"
                                name="coupon"
                                checked={appliedCoupon?.coupon_code === coupon.coupon_code}
                                onChange={() => setAppliedCoupon(coupon)}
                              />
                              <span className="font-bold text-xs">{coupon.coupon_code}</span>
                            </div>
                            <div className="text-xs text-gray-500 mb-1">{coupon.coupon_name}</div>
                            <div className="text-xs text-gray-400">Exp: {new Date(coupon.expire_date).toLocaleDateString()}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* order note */}
          <Card className="bg-white border border-gray-200 pb-0">
            {/* Header (clickable) */}
            <div className="flex items-center justify-between cursor-pointer px-6" onClick={() => setIsOpen2(!isOpen2)}>
              <div className="flex items-center gap-2">
                <NotebookPen size={18} />
                <span className="font-medium text-sm">Order Note (optional)</span>
              </div>
              <ChevronDown
                size={18}
                className={`transform transition-transform duration-300 ${isOpen2 ? "rotate-180" : "rotate-0"}`}
              />
            </div>

            {/* Collapsible content */}
            <div
              className={`transition-all duration-300 overflow-hidden ${
                isOpen2 ? "max-h-[300px] px-6" : "max-h-0 px-6"
              }`}
            >
              <CardContent className="pt-0 px-0 mb-4">
                <Textarea
                  className="rounded-sm shadow-none"
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  value={formData.orderNotes}
                  onChange={(e) => handleInputChange("orderNotes", e.target.value)}
                  rows={4}
                />
              </CardContent>
            </div>
          </Card>

          {/* Order Total */}
          <Card className="pt-0">
            <CardContent className="pt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">BDT {shippingFee ? shippingFee : "Flat rate: $19.00"}</span>
              </div>
              {paymentAmount ? (
                <div className="flex justify-between">
                  <span>Advance Payment</span>
                  <span className="font-semibold text-red-500">- BDT {paymentAmount ? paymentAmount : ""}</span>
                </div>
              ) : (
                ""
              )}
              {appliedCoupon && (
                <div className="flex justify-between text-sm font-medium">
                  <span>Discount  ({appliedCoupon.coupon_code})</span>
                  <span className="text-red-500 ">-{formatPrice(discount)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                {paymentAmount ? (
                  <span>{formatPrice(finalTotal - paymentAmount)}</span>
                ) : (
                  <span>{formatPrice(finalTotal)}</span>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between w-full flex-col">
            <div>
              <div className="flex items-start gap-3 mb-4 px-2">
                <Checkbox id="terms-2" defaultChecked />
                <div className="grid gap-2">
                  <Label htmlFor="terms-2">
                    By clicking this checkbox, you agree to the{" "}
                    <Link href="#" className="text-blue-600 hover:underline">
                      terms and conditions.
                    </Link>
                  </Label>
                </div>
              </div>
              <button
                onClick={handlePlaceOrder}
                className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white px-6 py-1 md:py-1.5 rounded-full text-sm md:text-base font-medium cursor-pointer hover:scale-105 transition flex items-center gap-2 w-full justify-center"
              >
                <LuInbox size={18}></LuInbox>
                Place order
              </button>
            </div>
          </div>
          {/* Other Customers Also Bought */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Other Customers Also Bought</CardTitle>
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
                  <ShoppingBag size={20} color="#0c23f4"></ShoppingBag>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
