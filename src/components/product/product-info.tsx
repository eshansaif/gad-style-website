"use client";

import { memo, useMemo, useState } from "react";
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
import { ProductDetails } from "@/app/(products)/products/[id]/DetailsWrapper";
import ProductAttributes from "./product-attributes";

/* 
========================================================
🔹 PRODUCT INFO COMPONENT
Handles all top product details display + variant selector + pricing UI.
Now dynamic: any attributes (Color, Size, Warranty etc.) are supported.
========================================================
*/
interface ProductInfoProps {
  product: ProductDetails;
  selectedVariant: any;
  selectedAttributes: Record<string, number>;
  onAttributeChange: (key: string, id: number) => void;
  quantity: number;
  reviewsData: any;
  inCart: boolean;
  inWishlist: boolean;
  cartItemQuantity?: number;
  onWishlistToggle: () => void;
  isInWishlist: boolean;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
  activeDiscountQuantity: () => number;
}

export const ProductInfo = memo(function ProductInfo({
  product,
  selectedVariant,
  selectedAttributes,
  onAttributeChange,
  quantity,
  reviewsData,
  inCart,
  inWishlist,
  cartItemQuantity,
  onQuantityChange,
  onWishlistToggle,
  isInWishlist,
  onAddToCart,
  onBuyNow,
  activeDiscountQuantity,
}: ProductInfoProps) {
  /* --------------------------------------------------
    STATUS / CART
  -------------------------------------------------- */
  const getStockStatus = () => {
    if (product.status === "Stock Out")
      return { text: "Out of Stock", color: "destructive" };
    if (product.status === "In Stock")
      return { text: "In Stock", color: "success" };
  };

  const stockStatus = getStockStatus();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"cart" | "buy" | null>(null);

  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);
  const { handleIncrementQuantity, handleDecrementQuantity } = useCartActions();

  const shippingThreshold = 4900;
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 1900;

  const openDrawer = (mode: "cart" | "buy") => {
    if (window.innerWidth < 768) {
      setDrawerMode(mode);
      setDrawerOpen(true);
    }
  };

  const summary = reviewsData?.summary ?? {
    average_rating: 0,
    total_reviews: 0,
    rating_counts: { "5": "0", "4": "0", "3": "0", "2": "0", "1": "0" },
  };

  // compute display price, old price, and savings
  const getDisplayPrice = () => {
    // when a variant (items_values) is active
    if (selectedVariant) {
      const sell = Number(selectedVariant.sell_price || 0);
      const disc = Number(selectedVariant.discount || 0);
      const discType = (selectedVariant.discount_type || "").toLowerCase();

      // prefer backend-calculated discounted_price
      if (selectedVariant.discounted_price && discType) {
        const main = Number(selectedVariant.discounted_price);
        const save = sell - main;
        return { main, old: sell, save };
      }

      if (disc && discType) {
        if (discType === "percentage" || discType === "percent") {
          const main = sell - (sell * disc) / 100;
          const save = sell - main;
          return { main, old: sell, save };
        }
        const main = sell - disc;
        return { main, old: sell, save: disc };
      }

      return { main: sell, old: null, save: 0 };
    }

    // normal product (no items_values)
    const base = Number(product.retails_price || 0);
    const disc = Number(product.discount || 0);
    const discType = (product.discount_type || "").toLowerCase();

    if (disc && discType) {
      if (discType === "percentage" || discType === "percent") {
        const main = base - (base * disc) / 100;
        const save = base - main;
        return { main, old: base, save };
      }
      const main = base - disc;
      return { main, old: base, save: disc };
    }

    return { main: base, old: null, save: 0 };
  };

  const {
    main: displayPrice,
    old: originalPrice,
    save: savingAmount,
  } = getDisplayPrice();

  const hasQtyDiscounts = !!product?.quantity_discounts?.length;

  const [minPerUnit, maxPerUnit] = useMemo(() => {
    if (!hasQtyDiscounts) return [null, null] as [number | null, number | null];
    const prices = product?.quantity_discounts.map((d) =>
      Number(d.per_unit_price)
    );
    return [Math.min(...prices), Math.max(...prices)] as [number, number];
  }, [hasQtyDiscounts, product.quantity_discounts]);

  /* --------------------------------------------------
    RENDER SECTION
  -------------------------------------------------- */
  return (
    <div className="space-y-4">
      {/* ---------------- Product name Header ---------------- */}
      <div className="flex items-center gap-1 md:mb-2 mb-3">
        <span className="text-xs px-2 font-medium bg-blue-600 rounded-xl text-white">
          New
        </span>
        <h1 className="text-base lg:text-lg font-semibold text-gray-900 leading-tight poppins">
          {product?.name}
        </h1>
      </div>

      {/* ---------------- Brand + Rating + SKU ---------------- */}
      <div className="flex md:flex-row flex-col md:items-center gap-4 md:mb-7">
        {product.brand_id !== null && (
          <>
            <div className="text-sm text-gray-800">
              <span className="font-semibold">Brand:</span>{" "}
              <Link href="/">{product?.brand_name}</Link>
            </div>

            <hr className="w-px hidden md:block h-4 bg-gray-700 opacity-50" />
          </>
        )}

        {summary?.total_reviews > 0 && (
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
        )}

        <div className="text-sm text-gray-800">
          <span className="font-semibold">SKU:</span>{" "}
          <Link href="/">{selectedVariant?.sku || product?.sku}</Link>
        </div>
      </div>

      {/* ---------------- Price Display ---------------- */}
      {/* <div className="flex md:items-center gap-3 items-start md:mb-5">
        <span className="md:text-3xl text-2xl font-bold">
          {formatPrice(displayPrice)}
        </span>
        <div className="flex md:flex-row md:gap-2 flex-col justify-start">
          {originalPrice ? (
            <span className="text-base text-gray-500 line-through">
              {formatPrice(originalPrice)}
            </span>
          ) : null}
          {savingAmount > 0 && (
            <Badge className="text-green-700 bg-transparent font-medium text-start pl-0 hidden md:block">
              (Save {formatPrice(savingAmount)})
            </Badge>
          )}
        </div>
      </div> */}

      {/* ---------------- Price Display ---------------- */}
      <div className="flex md:items-center gap-3 items-start md:mb-5">
        {hasQtyDiscounts && minPerUnit !== null && maxPerUnit !== null ? (
          // Quantity discount range: BDT ৳min-max / item
          <div className="flex flex-col">
            <span className="md:text-3xl text-2xl font-bold">
              BDT ৳{minPerUnit.toLocaleString()}-{maxPerUnit.toLocaleString()}
              <span className="text-sm text-gray-400 ml-2">/ item</span>
            </span>
          </div>
        ) : (
          // Normal / variant display
          <>
            <span className="md:text-3xl text-2xl font-bold">
              {formatPrice(displayPrice)}
            </span>
            <div className="flex md:flex-row md:gap-2 flex-col justify-start">
              {originalPrice ? (
                <span className="text-base text-gray-500 line-through">
                  {formatPrice(originalPrice)}
                </span>
              ) : null}
              {savingAmount > 0 && (
                <Badge className="text-green-700 bg-transparent font-medium text-start pl-0 hidden md:block">
                  (Save {formatPrice(savingAmount)})
                </Badge>
              )}
            </div>
          </>
        )}
      </div>

      {/* ---------------- Quantity discount boxes ---------------- */}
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
                }  rounded-lg px-4 py-3 bg-muted/30 inline-block cursor-pointer`}
              >
                <p className="text-lg font-semibold text-foreground">
                  BDT ৳{item.per_unit_price}
                </p>
                <p className="text-center text-muted-foreground font-semibold">
                  {item.min_quantity}+
                </p>
              </div>
            ))
          : ""}
      </div>

      {/* ---------------- Dynamic Attributes ---------------- */}
      {product.attributes && (
        <div className="grid grid-cols-2 gap-5 mt-5">
          <ProductAttributes
            attributes={product.attributes}
            selectedAttributes={selectedAttributes}
            onAttributeChange={onAttributeChange}
          />
        </div>
      )}

      {/* ---------------- Stock + Quantity ---------------- */}
      <div className="flex md:flex-row-reverse flex-col justify-end gap-x-14 gap-y-5 mt-6">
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

          {(selectedVariant?.quantity || product?.current_stock) > 0 && (
            <span className="text-sm text-gray-600">
              {selectedVariant?.quantity || product?.current_stock} units
              available
            </span>
          )}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4">
          <span className="font-semibold text-gray-900 text-sm">Quantity:</span>
          <QuantitySelector
            value={quantity}
            onChange={onQuantityChange}
            max={Math.min(
              selectedVariant?.quantity || product?.current_stock,
              10
            )}
            disabled={product?.status === "Stock Out"}
          />
        </div>
      </div>

      {/* ---------------- Wishlist + Buttons ---------------- */}
      <button
        onClick={onWishlistToggle}
        className={`h-9 md:hidden w-9 p-1.5 cursor-pointer transition-all border rounded-full border-gray-500 flex justify-center items-center ${
          isInWishlist ? "text-blue-700 border-blue-700" : "hover:text-blue-700"
        }`}
      >
        <Heart className={`h-5 w-5  ${isInWishlist ? "fill-current" : ""}`} />
      </button>

      {/* ---------------- Add to Cart / Buy Now ---------------- */}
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
              className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`}
            />
          </button>

          <Button
            onClick={() => {
              onAddToCart();
              setModalOpen(true);
              openDrawer("cart");
            }}
            disabled={
              product?.status === "Stock Out" ||
              selectedVariant?.quantity < quantity ||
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
              onBuyNow();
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
                            />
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
                  </div>
                ) : (
                  <p className="text-gray-500">Your cart is empty.</p>
                )}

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
