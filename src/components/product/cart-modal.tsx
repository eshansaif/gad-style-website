// "use client";
// import { noImage } from "@/app/(products)/products/[id]/layout";
// import { useCartActions } from "@/hooks/useCartActions";
// import { formatPrice } from "@/lib/utils";
// import { useAppSelector } from "@/store/hooks";
// import { motion, AnimatePresence } from "framer-motion";
// import { ShoppingCart } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { RxCross2 } from "react-icons/rx";

// export const CartModal = ({ isOpen, onClose }) => {
//   const cartItems = useAppSelector((state) => state.cart.items);
//   const cartTotal = useAppSelector((state) => state.cart.total);

//   const { handleIncrementQuantity, handleDecrementQuantity } = useCartActions();

//   if (!isOpen) return null;

//   // Safe quantity-discount resolver for a single item
//   const getDiscountedPrice = (item: any) => {
//     if (!item.discounted_id || !item.quantity_discounts) return 0;

//     const match = item.quantity_discounts.find(
//       (d: any) => d.id === item.discounted_id
//     );
//     return match ? Number(match.per_unit_price) : 0;
//   };

//   // Same helper as CartPage
//   const getLineUnitPrice = (item: any) => {
//     // 1️⃣ Quantity-discounted item (non-bundle)
//     if (item.discounted_id && !item.bundle_id && item.quantity_discounts) {
//       return getDiscountedPrice(item);
//     }

//     // 2️⃣ Bundle item
//     if (item.bundle_id && (item.product_item || item.product)) {
//       const base = item.product_item
//         ? Number(item.product_item.sell_price)
//         : Number(item.product?.retails_price || item.retails_price || 0);
//       const discVal = Number(item.discount_value || 0);
//       if (item.discount_type === "percentage")
//         return base - (base * discVal) / 100;
//       if (item.discount_type === "amount") return base - discVal;
//       return base;
//     }

//     // 3️⃣ Normal / variant product
//     return Number(
//       item.sell_price ||
//         item.product_item?.sell_price ||
//         item.retails_price ||
//         item.product?.retails_price ||
//         0
//     );
//   };

//   // ------------------------------ subtotal ------------------------------
//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + getLineUnitPrice(item) * item.quantity,
//     0
//   );

//   const shippingThreshold = 4900; // $49.00 in cents
//   const shippingCost = cartTotal >= shippingThreshold ? 0 : 70; // $19.00
//   const total = subtotal + shippingCost;
//   const remainingForFreeShipping = Math.max(0, shippingThreshold - cartTotal);

//   console.log(cartItems);

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed hidden inset-0 bg-black/40 backdrop-blur-sm md:flex items-center justify-center z-[99999] transition-transform duration-300 ease-in-out"
//         >
//           <motion.div
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.8, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="bg-white rounded-lg shadow-lg max-w-3xl w-full p-6"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="font-semibold text-base flex items-center gap-1">
//                 <ShoppingCart size={20}></ShoppingCart>
//                 Successfully added to your cart.
//               </h2>
//               <button
//                 onClick={onClose}
//                 className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full p-1.5 font-bold text-xl transition cursor-pointer"
//               >
//                 <RxCross2 size={18}></RxCross2>
//               </button>
//             </div>

//             {/* Main Content: Two Columns */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 gap-y-10 items-center">
//               {/* Left Column - Product Info */}
//               <div className="h-80 overflow-y-auto">
//                 {cartItems.length > 0 && (
//                   <div className="flex gap-4 flex-col justify-between ">
//                     {cartItems.map((item, idx) => {
//                       const unitPrice = getLineUnitPrice(item);

//                       return (
//                         <div
//                           key={idx}
//                           className="flex justify-start gap-4 items-center "
//                         >
//                           <div className="relative  rounded-xl">
//                             {item?.images?.[0] || item?.image_paths?.[0] ? (
//                               <Image
//                                 src={
//                                   item.images?.[0] ||
//                                   item.image_paths?.[0] ||
//                                   noImage
//                                 }
//                                 alt={item?.name || "Product image"}
//                                 height={60}
//                                 width={60}
//                                 className="object-contain rounded-xl"
//                               />
//                             ) : item?.product_item ? (
//                               <Image
//                                 src={item?.product_item?.images?.[0] || noImage}
//                                 alt={item?.name || "Product image"}
//                                 height={60}
//                                 width={60}
//                                 className="object-contain rounded-xl"
//                               />
//                             ) : item?.product ? (
//                               <Image
//                                 src={item?.product?.image_paths?.[0] || noImage}
//                                 alt={item?.name || "Product image"}
//                                 height={60}
//                                 width={60}
//                                 className="object-contain rounded-xl"
//                               />
//                             ) : (
//                               <Image
//                                 src={noImage}
//                                 alt={item?.name || "Product image"}
//                                 height={60}
//                                 width={60}
//                                 className="object-contain rounded-xl"
//                               />
//                             )}
//                           </div>
//                           <div className="space-y-3">
//                             <p className="font-medium text-sm">
//                               {item.name ||
//                                 item?.product?.name ||
//                                 item?.product_item?.product?.name}
//                             </p>
//                             {item.attributes &&
//                               Object.keys(item.attributes).length > 0 && (
//                                 <p className="text-xs text-gray-500">
//                                   {Object.entries(item.attributes)
//                                     .map(([key, val]) => `${key}: ${val}`)
//                                     .join(" • ")}
//                                 </p>
//                               )}
//                             {/* {item.attributes && (
//                               <>
//                                 <p className="text-gray-500 text-sm">
//                                   {item?.attributes?.Color &&
//                                     item?.attributes?.Color.find(
//                                       (vrnt) =>
//                                         vrnt.id ===
//                                         item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         ).attributes.Color
//                                     ).name}
//                                 </p>
//                                 <p className="text-gray-500 text-sm">
//                                   {item?.attributes?.Storage &&
//                                     item?.attributes?.Storage.find(
//                                       (vrnt) =>
//                                         vrnt.id ===
//                                         item.items_values.find(
//                                           (v) => v.id === item.product_item_id
//                                         ).attributes.Storage
//                                     ).name}
//                                 </p>
//                               </>
//                             )} */}
//                             <div className="mt-2 flex items-center gap-2 ">
//                               <div className="border rounded-full space-x-5 border-gray-300">
//                                 <button
//                                   className={`border px-1.5 rounded-full cursor-pointer ${
//                                     item.quantity <= 1
//                                       ? "bg-gray-100 text-gray-400"
//                                       : "bg-slate-100"
//                                   }`}
//                                   onClick={() =>
//                                     handleDecrementQuantity(item.id)
//                                   }
//                                   disabled={
//                                     item.quantity <= 1 || item.bundle_id
//                                   }
//                                 >
//                                   -
//                                 </button>
//                                 <span>{item.quantity}</span>
//                                 <button
//                                   disabled={
//                                     item.current_stock <= item.quantity ||
//                                     item.bundle_id
//                                   }
//                                   className={`border px-1.5 rounded-full cursor-pointer ${
//                                     item.quantity >= item.current_stock
//                                       ? "bg-gray-100 text-gray-400"
//                                       : "bg-slate-100"
//                                   } `}
//                                   onClick={() =>
//                                     handleIncrementQuantity(item.id)
//                                   }
//                                 >
//                                   +
//                                 </button>
//                               </div>
//                               <span>× {formatPrice(unitPrice)}</span>
//                             </div>
//                             <p className="mt-2 font-bold text-xl">
//                               {formatPrice(unitPrice * item.quantity)}
//                             </p>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>

//               {/* Right Column - Cart Summary */}
//               <div className="space-y-3">
//                 <p className="text-sm">
//                   There are{" "}
//                   <span className="text-blue-600 font-semibold">
//                     {cartItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
//                     items
//                   </span>{" "}
//                   in your cart.
//                 </p>

//                 <div className="flex justify-between mt-2 font-semibold text-sm">
//                   <span>Subtotal</span>
//                   <span>{formatPrice(subtotal)}</span>
//                 </div>
//                 <div className="flex justify-between text-sm text-gray-500">
//                   <span>Shipping</span>
//                   <span>
//                     {shippingCost === 0 ? "FREE" : formatPrice(shippingCost)}
//                   </span>
//                 </div>
//                 <div className="flex justify-between mt-2 font-bold text-base">
//                   <span>Total</span>
//                   <span>{formatPrice(total)}</span>
//                 </div>

//                 {/* Free Shipping Progress */}
//                 {remainingForFreeShipping > 0 && (
//                   <div className="mt-5">
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div
//                         className="bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] h-2 rounded-full relative"
//                         style={{
//                           width: `${Math.min(
//                             100,
//                             (cartTotal / shippingThreshold) * 100
//                           )}%`,
//                         }}
//                       >
//                         <div className="absolute -top-2 right-0 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[8px] px-1 py-1.5 rounded-full">
//                           {Math.round((cartTotal / shippingThreshold) * 100)}%
//                         </div>
//                       </div>
//                     </div>
//                     <p className="mt-4 text-sm">
//                       Spend{" "}
//                       <span className="font-bold">
//                         {formatPrice(remainingForFreeShipping)}
//                       </span>{" "}
//                       more to reach{" "}
//                       <span className="font-bold">FREE SHIPPING!</span>
//                     </p>
//                   </div>
//                 )}

//                 {/* Buttons */}
//                 <div className="flex items-center flex-col justify-center">
//                   <Link
//                     href="/cart"
//                     onClick={onClose}
//                     className="mt-2 w-full border border-gray-300 py-2 rounded font-semibold text-center hover:bg-gray-100"
//                   >
//                     VIEW CART
//                   </Link>
//                   <Link
//                     href="/checkout"
//                     className="mt-4 w-full bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 rounded font-bold text-center"
//                   >
//                     CHECKOUT
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

"use client";
import { noImage } from "@/app/(products)/products/[id]/layout";
import { useCartActions } from "@/hooks/useCartActions";
import { formatPrice } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RxCross2 } from "react-icons/rx";

export const CartModal = ({ isOpen, onClose }) => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);

  const { handleIncrementQuantity, handleDecrementQuantity } = useCartActions();

  if (!isOpen) return null;

  // Safe quantity-discount resolver for a single item
  const getDiscountedPrice = (item: any) => {
    if (!item.discounted_id || !item.quantity_discounts) return 0;

    const match = item.quantity_discounts.find(
      (d: any) => d.id === item.discounted_id
    );
    return match ? Number(match.per_unit_price) : 0;
  };

  // Same helper as CartPage
  const getLineUnitPrice = (item: any) => {
    // 1️⃣ Quantity-discounted item (non-bundle)
    if (item.discounted_id && !item.bundle_id && item.quantity_discounts) {
      return getDiscountedPrice(item);
    }

    // 2️⃣ Bundle item
    if (item.bundle_id && (item.product_item || item.product)) {
      const base = item.product_item
        ? Number(item.product_item.sell_price)
        : Number(item.product?.retails_price || item.retails_price || 0);
      const discVal = Number(item.discount_value || 0);
      if (item.discount_type === "percentage")
        return base - (base * discVal) / 100;
      if (item.discount_type === "amount") return base - discVal;
      return base;
    }

    // 3️⃣ Normal / variant product
    return Number(
      item.sell_price ||
        item.product_item?.sell_price ||
        item.retails_price ||
        item.product?.retails_price ||
        0
    );
  };

  // ------------------------------ subtotal ------------------------------
  const subtotal = cartItems.reduce(
    (sum, item) => sum + getLineUnitPrice(item) * item.quantity,
    0
  );

  const shippingThreshold = 4900; // $49.00 in cents
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 70; // $19.00
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, shippingThreshold - cartTotal);

  console.log(cartItems);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed hidden inset-0 bg-black/40 backdrop-blur-sm md:flex items-center justify-center z-[99999] transition-transform duration-300 ease-in-out"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-lg max-w-3xl w-full p-6"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-base flex items-center gap-1">
                <ShoppingCart size={20}></ShoppingCart>
                Successfully added to your cart.
              </h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full p-1.5 font-bold text-xl transition cursor-pointer"
              >
                <RxCross2 size={18}></RxCross2>
              </button>
            </div>

            {/* Main Content: Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 gap-y-10 items-center">
              {/* Left Column - Product Info */}
              <div className="h-80 overflow-y-auto">
                {cartItems.length > 0 && (
                  <div className="flex gap-4 flex-col justify-between ">
                    {cartItems.map((item, idx) => {
                      const unitPrice = getLineUnitPrice(item);

                      return (
                        <div
                          key={idx}
                          className="flex justify-start gap-4 items-center "
                        >
                          <div className="relative  rounded-xl">
                            {item?.images?.[0] || item?.image_paths?.[0] ? (
                              <Image
                                src={
                                  item.images?.[0] ||
                                  item.image_paths?.[0] ||
                                  noImage
                                }
                                alt={item?.name || "Product image"}
                                height={60}
                                width={60}
                                className="object-contain rounded-xl"
                              />
                            ) : item?.product_item ? (
                              <Image
                                src={item?.product_item?.images?.[0] || noImage}
                                alt={item?.name || "Product image"}
                                height={60}
                                width={60}
                                className="object-contain rounded-xl"
                              />
                            ) : item?.product ? (
                              <Image
                                src={item?.product?.image_paths?.[0] || noImage}
                                alt={item?.name || "Product image"}
                                height={60}
                                width={60}
                                className="object-contain rounded-xl"
                              />
                            ) : (
                              <Image
                                src={noImage}
                                alt={item?.name || "Product image"}
                                height={60}
                                width={60}
                                className="object-contain rounded-xl"
                              />
                            )}
                          </div>
                          <div className="space-y-3">
                            <p className="font-medium text-sm">
                              {item.name ||
                                item?.product?.name ||
                                item?.product_item?.product?.name}
                            </p>
                            {item.attributes &&
                              Object.keys(item.attributes).length > 0 && (
                                <p className="text-xs text-gray-500">
                                  {Object.entries(item.attributes)
                                    .map(([key, val]) => `${key}: ${val}`)
                                    .join(" • ")}
                                </p>
                              )}
                            {/* {item.attributes && (
                              <>
                                <p className="text-gray-500 text-sm">
                                  {item?.attributes?.Color &&
                                    item?.attributes?.Color.find(
                                      (vrnt) =>
                                        vrnt.id ===
                                        item.items_values.find(
                                          (v) => v.id === item.product_item_id
                                        ).attributes.Color
                                    ).name}
                                </p>
                                <p className="text-gray-500 text-sm">
                                  {item?.attributes?.Storage &&
                                    item?.attributes?.Storage.find(
                                      (vrnt) =>
                                        vrnt.id ===
                                        item.items_values.find(
                                          (v) => v.id === item.product_item_id
                                        ).attributes.Storage
                                    ).name}
                                </p>
                              </>
                            )} */}
                            <div className="mt-2 flex items-center gap-2 ">
                              <div className="border rounded-full space-x-5 border-gray-300">
                                <button
                                  className={`border px-1.5 rounded-full cursor-pointer ${
                                    item.quantity <= 1
                                      ? "bg-gray-100 text-gray-400"
                                      : "bg-slate-100"
                                  }`}
                                  onClick={() =>
                                    handleDecrementQuantity(item.id)
                                  }
                                  disabled={
                                    item.quantity <= 1 || item.bundle_id
                                  }
                                >
                                  -
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                  disabled={
                                    item.current_stock <= item.quantity ||
                                    item.bundle_id
                                  }
                                  className={`border px-1.5 rounded-full cursor-pointer ${
                                    item.quantity >= item.current_stock
                                      ? "bg-gray-100 text-gray-400"
                                      : "bg-slate-100"
                                  } `}
                                  onClick={() =>
                                    handleIncrementQuantity(item.id)
                                  }
                                >
                                  +
                                </button>
                              </div>
                              <span>× {formatPrice(unitPrice)}</span>
                            </div>
                            <p className="mt-2 font-bold text-xl">
                              {formatPrice(unitPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Column - Cart Summary */}
              <div className="space-y-3">
                <p className="text-sm">
                  There are{" "}
                  <span className="text-blue-600 font-semibold">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                    items
                  </span>{" "}
                  in your cart.
                </p>

                <div className="flex justify-between mt-2 font-semibold text-sm">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? "FREE" : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between mt-2 font-bold text-base">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                {/* Free Shipping Progress */}
                {remainingForFreeShipping > 0 && (
                  <div className="mt-5">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] h-2 rounded-full relative"
                        style={{
                          width: `${Math.min(
                            100,
                            (cartTotal / shippingThreshold) * 100
                          )}%`,
                        }}
                      >
                        <div className="absolute -top-2 right-0 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[8px] px-1 py-1.5 rounded-full">
                          {Math.round((cartTotal / shippingThreshold) * 100)}%
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm">
                      Spend{" "}
                      <span className="font-bold">
                        {formatPrice(remainingForFreeShipping)}
                      </span>{" "}
                      more to reach{" "}
                      <span className="font-bold">FREE SHIPPING!</span>
                    </p>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex items-center flex-col justify-center">
                  <Link
                    href="/cart"
                    onClick={onClose}
                    className="mt-2 w-full border border-gray-300 py-2 rounded font-semibold text-center hover:bg-gray-100"
                  >
                    VIEW CART
                  </Link>
                  <Link
                    href="/checkout"
                    className="mt-4 w-full bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 rounded font-bold text-center"
                  >
                    CHECKOUT
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
