"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Star,
  CheckCircle,
  AlertCircle,
  ShoppingCart,
  Heart,
} from "lucide-react";
import { QuantitySelector } from "@/components/QuantitySelector";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { CartModal } from "./cart-modal";
import { useAppSelector } from "@/store/hooks";
import { useCartActions } from "@/hooks/useCartActions";
import { motion, AnimatePresence } from "framer-motion";
import ColorSelector from "./ColorSelector";
import { ProductDetails } from "@/app/(products)/products/[id]/DetailsWrapper";
import ProductAttributes from "./product-attributes";

interface ProductInfoProps {
  product: ProductDetails;
  quantity: number;
  selectedColor: number;
  selectedSize: string;
  selectedStorage: number;
  inCart: boolean;
  inWishlist: boolean;
  cartItemQuantity?: number;
  onWishlistToggle: () => void;
  isInWishlist: boolean;
  onQuantityChange: (quantity: number) => void;
  onColorChange: (colorId: string) => void;
  onSizeChange: (sizeId: string) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
  onImageChange: (key: string, id: number) => void;
  activeDiscountQuantity: () => number;
}

export const ProductInfo = memo(function ProductInfo({
  product,
  data,
  quantity,
  selectedColor,
  reviewsData,
  onImageChange,
  selectedStorage,
  selectedSize,
  inCart,
  inWishlist,
  cartItemQuantity,
  onQuantityChange,
  onColorChange,
  onWishlistToggle,
  isInWishlist,
  onSizeChange,
  onAddToCart,
  onBuyNow,
  activeDiscountQuantity,
}: ProductInfoProps) {
  const getStockStatus = () => {
    if (product.status === "Stock Out")
      return { text: "Out of Stock", color: "destructive" };
    if (product.status === "In Stock")
      return { text: "In Stock", color: "success" };
  };
  // console.log(product);
  const stockStatus = getStockStatus();

  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState(null); // 'cart' or 'buy'

  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);

  const { handleIncrementQuantity, handleDecrementQuantity } = useCartActions();

  const shippingThreshold = 4900; // $49.00 in cents
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 1900;
console.log(data);
  const openDrawer = (mode) => {
    if (window.innerWidth < 768) {
      // Only mobile
      setDrawerMode(mode);
      setDrawerOpen(true);
    }
  };

  const summary = reviewsData?.summary ?? {
    average_rating: 0,
    total_reviews: 0,
    rating_counts: { "5": "0", "4": "0", "3": "0", "2": "0", "1": "0" },
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 md:mb-2 mb-3">
        <span className="text-xs px-2 font-medium bg-blue-600 rounded-xl text-white">
          New
        </span>
        <h1 className="text-base lg:text-lg font-semibold text-gray-900 leading-tight poppins">
          {product?.name}
        </h1>
      </div>

      <div className="flex md:flex-row flex-col md:items-center gap-4 md:mb-7">
       {
        product.brand_id !== null ?  <>
        <div className="text-sm text-gray-800">
          <span className="font-semibold">Brand:</span>{" "}
          <Link href="/">{product?.brand_name}</Link>
        </div>

        <hr className="w-px hidden md:block h-4 bg-gray-700 opacity-50" />
        </> : ""
       }
        {
          summary?.total_reviews > 0 ? (
            <>
            <div className="flex items-center gap-2">
          <div className="flex">
             {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < Math.floor(Number(summary.average_rating))
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {summary.average_rating?.toFixed(1) ?? "0.0"}
          </span>
          <span className="text-sm text-gray-500">
            ({summary.total_reviews} reviews)
          </span>
        </div>

        <hr className="w-px hidden md:block h-4 bg-gray-700 opacity-50" />
            </>
          ) : ""
        }

        <div className="text-sm text-gray-800">
          <span className="font-semibold">SKU:</span>{" "}
          <Link href="/">{product?.sku}</Link>
        </div>
      </div>

      <div className="flex items-center gap-4 md:mb-5">
        <div className="flex md:items-center gap-3 items-start">
          <span className="md:text-3xl text-2xl font-bold">
            {product?.quantity_discounts?.length ? (
              <>
                BDT ৳{Math.min(
                  ...product?.quantity_discounts.map(
                    (item) => item.per_unit_price
                  )
                )}{"-"}
                {Math.max(
                  ...product?.quantity_discounts.map(
                    (item) => item.per_unit_price
                  )
                )}
                <span className="text-gray-400 text-sm ml-2">/ item</span>
              </>
            ) : product?.discount ? (
              product.discount_type === "Fixed" ? (
                formatPrice(product?.retails_price - product?.discount)
              ) : (
                formatPrice(
                  product?.retails_price -
                    (product?.retails_price * product?.discount) / 100
                )
              )
            ) : (
              formatPrice(product?.retails_price)
            )}
          </span>
          <div className="flex md:flex-row md:gap-2 flex-col justify-start">
            {product?.discount ? (
              <span className="text-base text-gray-500 line-through">
                {formatPrice(product?.retails_price)}
              </span>
            ) : (
              ""
            )}
            {!product?.discount ? (
              " "
            ) : product.discount_type === "Fixed" ? (
              <Badge className="text-green-700 bg-transparent font-medium text-start pl-0 hidden md:block">
                Save {formatPrice(product?.discount)}
              </Badge>
            ) : (
              <Badge className="text-green-700 bg-transparent font-medium text-start pl-0 hidden md:block">
                Save{" "}
                {formatPrice(
                  (product?.retails_price * product?.discount) / 100
                )}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between md:mt-6">
        <div>
          {product?.variants?.colors?.length > 0 && (
            <div>
              <h3 className="font-medium mb-3 text-xs text-gray-900">
                <span className="font-semibold text-sm">Color:</span>{" "}
                {
                  product?.variants?.colors.find((c) => c.id === selectedColor)
                    ?.name
                }
              </h3>
              <div className="flex gap-3">
                {product?.variants?.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => onColorChange(color.id)}
                    disabled={!color.available}
                    className={`w-12 h-12 cursor-pointer rounded-full border-2 transition-all duration-200 flex items-center justify-center overflow-hidden ${
                      selectedColor === color.id
                        ? "border-gray-100 ring-1 ring-blue-300 shadow-md"
                        : "border-gray-300 hover:border-blue-300"
                    } ${
                      !color.available ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    title={color.name}
                  >
                    <Image
                      width={35}
                      height={35}
                      unoptimized
                      src={color.img}
                      alt="color_img"
                      className="rounded-full object-cover"
                    />

                    {!color.available && (
                      <div className="absolute w-10 h-10 rounded-full bg-gray-400/50 flex items-center justify-center">
                        <div className="w-6 h-0.5 bg-gray-600 rotate-45"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quantity based unit price */}

      <div className="flex gap-2">
        {product?.quantity_discounts?.length
          ? product.quantity_discounts.map((item) => (
              <div
                onClick={() =>
                  product.current_stock > quantity &&
                  onQuantityChange(item.min_quantity)
                }
                key={item.id}
                className={`${
                  activeDiscountQuantity() === item.id
                    ? "border-2 border-foreground"
                    : "border-2 border-gray-400"
                }  rounded-lg px-4 py-3 bg-muted/30 inline-block cursor-pointer
              `}
              >
                <p className="text-lg font-semibold text-foreground">
                  BDT ৳
                  {/* {item.discount_type === "amount"
                    ? product.retails_price - parseInt(item.discount_value)
                    : product.retails_price -
                      (product.retails_price * parseInt(item.discount_value)) /
                        100} */}
                        {item.per_unit_price}
                </p>
                <p className="text-center text-muted-foreground font-semibold">
                  {item.min_quantity}+
                </p>
              </div>
            ))
          : ""}
      </div>

      {/* Coupon Section */}

      <div className="bg-[linear-gradient(62deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] pr-2 ml-5 md:pl-3 pl-5 md:py-2.5 py-2 shadow-sm relative mt-10 rounded-r-sm md:w-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="absolute md:-left-12 -left-8 md:mb-2 mb-1">
              <Image
                src="/gift-box (1).png"
                alt="logo"
                width={100}
                height={100}
                className="w-12 md:w-14"
              />
            </div>
            <div>
              <p className=" text-white text-xs font-semibold">
                Get <span className=" font-bold text-base">$15</span> off with
                new buyer coupon
              </p>
            </div>
          </div>
          <button className="text-gray-700 bg-[#ffffff] text-xs font-semibold rounded-full md:px-4 px-2 md:py-1.5 py-0.5 mt-0.5 border border-gray-600/60">
            Claim Now
          </button>
        </div>

        <div className="absolute md:right-32 right-24 md:top-10 top-9 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
        <div className="absolute md:right-32 right-24 md:bottom-10 bottom-9 overflow-hidden bg-[#ffffff] h-4 w-4 rounded-4xl"></div>
      </div>

      {/* quantity fields */}

      <div className="flex md:flex-row-reverse flex-col justify-end gap-x-14 gap-y-5">
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <Badge
            variant={
              stockStatus.color === "success" ? "default" : "destructive"
            }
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
          {product?.current_stock > 0 && (
            <span className="text-sm text-gray-600">
              {product?.current_stock} units available
            </span>
          )}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4">
          <span className="font-semibold text-gray-900 text-sm">Quantity:</span>
          <QuantitySelector
            value={quantity}
            onChange={onQuantityChange}
            max={Math.min(product?.current_stock, 10)}
            disabled={product?.status === "Stock Out"}
          />
        </div>
      </div>

      {/* attributes  */}
      {product.attributes && (
        <div className="grid grid-cols-2 gap-5">
          <ProductAttributes
            selectedColor={selectedColor}
            selectedStorage={selectedStorage}
            onImageChange={onImageChange}
            attributes={product.attributes}
          />
        </div>
      )}

      {/* Action buttons */}

      <button
        onClick={onWishlistToggle}
        className={`h-9 md:hidden w-9 p-1.5 cursor-pointer transition-all border rounded-full border-gray-500 flex justify-center items-center ${
          isInWishlist ? "text-blue-700 border-blue-700" : "hover:text-blue-700"
        }`}
      >
        <Heart className={`h-5 w-5  ${isInWishlist ? "fill-current" : ""}`} />
      </button>

      <>
        <div className="fixed -bottom-1 left-0 w-full bg-white md:bg-transparent p-3 md:border-none border-t border-gray-200 flex gap-3 items-center md:static z-50">
          <button
            onClick={onWishlistToggle}
            className={`h-9 hidden md:flex w-9 p-1.5 cursor-pointer transition-all border rounded-full border-gray-500 justify-center items-center ${
              isInWishlist
                ? "text-blue-700 border-blue-700"
                : "hover:text-blue-700"
            }`}
          >
            <Heart
              className={`h-5 w-5  ${isInWishlist ? "fill-current" : ""}`}
            />
          </button>
          <Button
            onClick={() => {
              onAddToCart();
              setModalOpen?.(true);
              openDrawer("cart");
            }}
            disabled={
              product?.status === "Stock Out" ||
              product?.current_stock < quantity ||
              inCart
            }
            className="flex-1 flex items-center justify-center gap-2 text-blue-700 font-semibold rounded-sm border-2 border-blue-700 bg-white hover:bg-blue-700 hover:text-white transition cursor-pointer"
          >
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>

          <CartModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            cartItemQuantity={cartItemQuantity}
          />

          <Button
            onClick={() => {
              onBuyNow?.();
              openDrawer("buy");
            }}
            disabled={product?.status === "Stock Out"}
            className="flex-1 bg-gradient-to-r from-blue-700 to-cyan-400 text-white rounded-sm shadow-lg hover:shadow-xl transition cursor-pointer"
          >
            Buy Now
          </Button>
        </div>

        {/* Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm bg-opacity-50 h-screen z-[999999999]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
              />

              {/* Drawer content */}
              <motion.div
                className="fixed bottom-0 left-0 w-full bg-white rounded-t-2xl shadow-lg z-[99998888999] p-5"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <h2 className="text-lg font-bold mb-4">Your Cart</h2>

                {cartItems.length > 0 ? (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between border-b pb-5"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-16 rounded-md">
                            <Image
                              className="rounded-md"
                              width={200}
                              height={200}
                              alt="product"
                              src="/realme03.jpg"
                            ></Image>
                          </div>
                          <div>
                            <p className="font-medium text-lg truncate">
                              {item.name}
                            </p>
                            <p className=" text-gray-800 font-bold text-2xl">
                              ${item.price}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center justify-between">
                      <ColorSelector
                        colors={[
                          { label: "Gray", image: "/realme01.jpg" },
                          { label: "Green", image: "/realme02.jpg" },

                          { label: "Black", image: "/realme03.jpg" },
                        ]}
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleDecrementQuantity(cartItems[0].productId)
                          }
                          className="px-2 py-1 border rounded"
                        >
                          -
                        </button>
                        <span>{cartItems[0].quantity}</span>
                        <button
                          onClick={() =>
                            handleIncrementQuantity(cartItems[0].productId)
                          }
                          className="px-2 py-1 border rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">Your cart is empty.</p>
                )}

                {/* Conditional button */}
                {drawerMode === "cart" && (
                  <Button className="mt-4 w-full flex-1 flex items-center justify-center gap-2 text-blue-700 font-semibold rounded-sm border-2 border-blue-700 bg-white hover:bg-blue-700 hover:text-white transition">
                    Add to Cart
                  </Button>
                )}
                {drawerMode === "buy" && (
                  <Button className="mt-4 w-full bg-gradient-to-r from-blue-700 to-cyan-400 text-white py-3 rounded-lg">
                    Buy Now
                  </Button>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    </div>
  );
});
