"use client";

import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addToCart,
  updateQuantity,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from "../store/slices/cartSlice";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useCartActions = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  // --- price helper: handles normal and items_values (variants) ---
  // const computeUnitPrice = (product: any): number => {
  //   const hasVariant = !!product.product_item_id;

  //   // Variant / items_values case
  //   if (hasVariant && Array.isArray(product.items_values)) {
  //     const variantId = product.product_item_id.toString();
  //     const v = product.items_values.find(
  //       (it: any) => it.id.toString() === variantId
  //     );
  //     if (!v) return Number(product.retails_price || 0);

  //     const sell = Number(v.sell_price || 0);
  //     const vDisc = Number(v.discount || 0);
  //     const vDiscType = (v.discount_type || "").toLowerCase();

  //     // 1) if discounted_price exists, always prefer it
  //     if (v.discounted_price && vDiscType) {
  //       return Number(v.discounted_price);
  //     }

  //     // 2) calculate from sell_price if discount present
  //     if (vDisc && vDiscType) {
  //       if (vDiscType === "percentage" || vDiscType === "percent") {
  //         const main = sell - (sell * vDisc) / 100;
  //         return main;
  //       }
  //       // fixed / amount
  //       return sell - vDisc;
  //     }

  //     // 3) no variant discount → just sell_price
  //     return sell;
  //   }

  //   // Normal product (no items_values): use product-level discount
  //   const base = Number(product.retails_price || 0);
  //   const pDisc = Number(product.discount || 0);
  //   const pDiscType = (product.discount_type || "").toLowerCase();

  //   if (pDisc && pDiscType) {
  //     if (pDiscType === "percentage" || pDiscType === "percent") {
  //       const main = base - (base * pDisc) / 100;
  //       return main;
  //     }
  //     // fixed / amount
  //     return base - pDisc;
  //   }

  //   // no discount
  //   return base;
  // };

  // --- price helper: handles normal, variants and quantity_discounts ---
  const computeUnitPrice = (product: any): number => {
    const hasVariant = !!product.product_item_id;
    let unit: number;

    // Variant / items_values case
    if (hasVariant && Array.isArray(product.items_values)) {
      const variantId = product.product_item_id.toString();
      const v = product.items_values.find(
        (it: any) => it.id.toString() === variantId
      );
      if (!v) return Number(product.retails_price || 0);

      const sell = Number(v.sell_price || 0);
      const vDisc = Number(v.discount || 0);
      const vDiscType = (v.discount_type || "").toLowerCase();

      // 1) if discounted_price exists, always prefer it
      if (v.discounted_price && vDiscType) {
        unit = Number(v.discounted_price);
      } else if (vDisc && vDiscType) {
        // 2) calculate from sell_price if discount present
        if (vDiscType === "percentage" || vDiscType === "percent") {
          unit = sell - (sell * vDisc) / 100;
        } else {
          // fixed / amount
          unit = sell - vDisc;
        }
      } else {
        // 3) no variant discount → just sell_price
        unit = sell;
      }
    } else {
      // Normal product (no items_values): use product-level discount
      const base = Number(product.retails_price || 0);
      const pDisc = Number(product.discount || 0);
      const pDiscType = (product.discount_type || "").toLowerCase();

      if (pDisc && pDiscType) {
        if (pDiscType === "percentage" || pDiscType === "percent") {
          const main = base - (base * pDisc) / 100;
          unit = main;
        } else {
          // fixed / amount
          unit = base - pDisc;
        }
      } else {
        // no discount
        unit = base;
      }
    }

    // 🔹 4) Quantity discount override (per-unit price from table)
    if (
      product.discounted_id &&
      Array.isArray(product.quantity_discounts) &&
      product.quantity_discounts.length
    ) {
      const match = product.quantity_discounts.find(
        (d: any) => d.id === product.discounted_id
      );
      if (match) {
        unit = Number(match.per_unit_price);
      }
    }

    return unit;
  };

  // Add to cart – now supports variant (items_values) products
  // const handleAddToCart = (product: any, quantity = 1) => {
  //   try {
  //     const isBundleItem = !!product.bundle_id;
  //     // 1️⃣ Bundle item (from product.data.bundles[0].items)
  //     if (isBundleItem) {
  //       const bundle = product;

  //       // real product + variant ids
  //       const productId = bundle.product_item
  //         ? bundle.product_item.product_id?.toString()
  //         : bundle.product?.id?.toString() || "";

  //       const productItemId = bundle.product_item_id
  //         ? bundle.product_item_id.toString()
  //         : null;

  //       // compute discounted unit price (bundle discount)
  //       const base = bundle.product_item
  //         ? Number(bundle.product_item.sell_price)
  //         : Number(bundle.product?.retails_price || 0);

  //       const discVal = Number(bundle.discount_value || 0);
  //       let finalPrice = base;
  //       if (bundle.discount_type === "percentage") {
  //         finalPrice = base - (base * discVal) / 100;
  //       } else if (bundle.discount_type === "amount") {
  //         finalPrice = base - discVal;
  //       }

  //       // unique id: bundle + product + variant
  //       const uniqueId = `bundle-${bundle.bundle_id}-${productId}-${
  //         productItemId || ""
  //       }`;

  //       const payload = {
  //         ...bundle, // keeps bundle_id, product_item, product, discounts, etc.
  //         id: uniqueId,
  //         productId,
  //         product_item_id: productItemId,
  //         quantity,
  //         sell_price: finalPrice,
  //         retails_price: finalPrice,
  //         current_stock:
  //           bundle.product_item?.quantity ?? bundle.product?.current_stock ?? 0,
  //       };

  //       dispatch(addToCart(payload));
  //       toast.success("Bundle item added to cart");
  //       return; // ⬅ do NOT run normal product logic
  //     }

  //     // 2️⃣ Normal product (simple or variant)
  //     // Detect if variant / items_values chosen
  //     const hasVariant = !!product.product_item_id;

  //     const productId = product.id?.toString();
  //     const productItemId = hasVariant
  //       ? product.product_item_id?.toString()
  //       : null;

  //     // Unique key so each variant acts independently
  //     const uniqueId = hasVariant ? `${productId}-${productItemId}` : productId;

  //     // 🧮 this now handles both normal and items_values
  //     const basePrice = computeUnitPrice(product);

  //     let simplifiedAttrs: Record<string, string> = {};
  //     if (hasVariant && product.attributes && product.items_values) {
  //       const variant = product.items_values.find(
  //         (v) => v.id === product.product_item_id
  //       );
  //       if (variant && variant.attributes) {
  //         Object.entries(variant.attributes).forEach(([attrName, valueId]) => {
  //           const list = product.attributes[attrName];
  //           const match = Array.isArray(list)
  //             ? list.find((opt: any) => opt.id === valueId)
  //             : null;
  //           if (match) simplifiedAttrs[attrName] = match.name;
  //         });
  //       }
  //     }

  //     const payload = {
  //       id: uniqueId,
  //       productId: productId,
  //       product_item_id: productItemId,
  //       name: product.name,
  //       quantity,
  //       sell_price: basePrice,
  //       retails_price: basePrice,
  //       current_stock:
  //         product.quantity ??
  //         product.current_stock ??
  //         product.product_item?.quantity ??
  //         0,
  //       images: product.images || product.image_paths || [],
  //       attributes: simplifiedAttrs, // 🟢 only selected values
  //       productPayload: {
  //         product_id: Number(productId),
  //         product_item_id: hasVariant ? Number(productItemId) : null,
  //         qty: quantity,
  //         price: basePrice,
  //         mode: 1,
  //         size: 1,
  //         sales_id: 3,
  //       },
  //     };

  //     dispatch(addToCart(payload));
  //     toast.success("Added to cart");
  //   } catch (error) {
  //     toast.error("Failed to add item to cart");
  //   }
  // };

  // Add to cart – now supports bundle, variant, quantity discount
  const handleAddToCart = (product: any, quantity = 1) => {
    try {
      const isBundleItem = !!product.bundle_id;

      // 1️⃣ Bundle item (from product.data.bundles[0].items)
      if (isBundleItem) {
        const bundle = product;

        // real product + variant ids
        const productId = bundle.product_item
          ? bundle.product_item.product_id?.toString()
          : bundle.product?.id?.toString() || "";

        const productItemId = bundle.product_item_id
          ? bundle.product_item_id.toString()
          : null;

        // compute discounted unit price (bundle discount)
        const base = bundle.product_item
          ? Number(bundle.product_item.sell_price)
          : Number(bundle.product?.retails_price || 0);

        const discVal = Number(bundle.discount_value || 0);
        let finalPrice = base;
        if (bundle.discount_type === "percentage") {
          finalPrice = base - (base * discVal) / 100;
        } else if (bundle.discount_type === "amount") {
          finalPrice = base - discVal;
        }

        // unique id: bundle + product + variant
        const uniqueId = `bundle-${bundle.bundle_id}-${productId}-${
          productItemId || ""
        }`;

        const payload = {
          ...bundle, // keeps bundle_id, product_item, product, discounts, etc.
          id: uniqueId,
          productId,
          product_item_id: productItemId,
          quantity,
          sell_price: finalPrice,
          retails_price: finalPrice,
          current_stock:
            bundle.product_item?.quantity ?? bundle.product?.current_stock ?? 0,
        };

        dispatch(addToCart(payload));
        toast.success("Bundle item added to cart");
        return; // ⬅ do NOT run normal product logic
      }

      // 2️⃣ Normal product (simple or variant)
      const hasVariant = !!product.product_item_id;

      const productId = product.id?.toString();
      const productItemId = hasVariant
        ? product.product_item_id?.toString()
        : null;

      // Unique key so each variant acts independently
      const uniqueId = hasVariant ? `${productId}-${productItemId}` : productId;

      // 🧮 this now handles normal, variant and quantity discount
      const basePrice = computeUnitPrice(product);

      let simplifiedAttrs: Record<string, string> = {};
      if (hasVariant && product.attributes && product.items_values) {
        const variant = product.items_values.find(
          (v) => v.id === product.product_item_id
        );
        if (variant && variant.attributes) {
          Object.entries(variant.attributes).forEach(([attrName, valueId]) => {
            const list = product.attributes[attrName];
            const match = Array.isArray(list)
              ? list.find((opt: any) => opt.id === valueId)
              : null;
            if (match) simplifiedAttrs[attrName] = match.name;
          });
        }
      }

      const payload = {
        id: uniqueId,
        productId: productId,
        product_item_id: productItemId,
        name: product.name,
        quantity,
        sell_price: basePrice, // ✅ already discounted / quantity-priced
        retails_price: basePrice,
        current_stock:
          product.quantity ??
          product.current_stock ??
          product.product_item?.quantity ??
          0,
        images: product.images || product.image_paths || [],
        attributes: simplifiedAttrs, // 🟢 only selected values

        // 🔹 keep quantity discount info in the cart item
        discounted_id: product.discounted_id || null,
        quantity_discounts: product.quantity_discounts || [],

        productPayload: {
          product_id: Number(productId),
          product_item_id: hasVariant ? Number(productItemId) : null,
          qty: quantity,
          price: basePrice,
          mode: 1,
          size: 1,
          sales_id: 3,
        },
      };

      dispatch(addToCart(payload));
      toast.success("Added to cart");
    } catch (error) {
      toast.error("Failed to add item to cart");
    }
  };

  // Buy now
  // -----------------------------------------
  // Buy Now – add if missing, else just go
  // -----------------------------------------
  const handleBuyNow = (product: any, quantity = 1) => {
    try {
      // Determine if this is a variant (specific product_item_id)
      const hasVariant = !!product.product_item_id;

      const productId = product.id?.toString();
      const productItemId = hasVariant
        ? product.product_item_id?.toString()
        : null;

      // ✅ Build the same unique ID you use in handleAddToCart
      const uniqueId = hasVariant ? `${productId}-${productItemId}` : productId;

      // 🧠 See if it already exists in the cart
      const alreadyExists = cartItems.some(
        (item) =>
          item.id === uniqueId ||
          (item.productId === productId &&
            (!hasVariant || item.product_item_id === productItemId))
      );

      // 🛒 Add only if not present
      if (!alreadyExists) {
        dispatch(addToCart({ ...product, quantity }));
      }

      // ✅ Always redirect to checkout page
      router.push("/checkout");
    } catch (error) {
      toast.error("Failed to proceed to checkout");
    }
  };

  // Update quantity
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    try {
      dispatch(updateQuantity({ productId, quantity }));
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  // Increment
  const handleIncrementQuantity = (productId: number) => {
    try {
      dispatch(incrementQuantity(productId));
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  // Decrement
  const handleDecrementQuantity = (productId: number) => {
    try {
      dispatch(decrementQuantity(productId));
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  // Remove from cart
  const handleRemoveFromCart = (productId: number) => {
    try {
      dispatch(removeFromCart(productId));
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  // --- Wishlist FIXED ---
  const handleToggleWishlist = (product: any) => {
    try {
      const productId = product.id?.toString();
      if (!productId) return toast.error("Invalid product");

      const alreadyInWishlist = wishlistItems.some(
        (item) => item.productId.toString() === productId
      );

      dispatch(
        toggleWishlist({
          id: `wishlist-${productId}`,
          productId,
          name: product.name,
          price: product.price || product.retails_price,
          image:
            product?.image_path || product?.images?.[0] || product?.image || "",
          discount: product.discount,
          brand: product?.brands?.name || product?.brand_name || "",
          addedAt: new Date().toISOString(),
        })
      );

      toast.success(
        alreadyInWishlist ? "Removed from wishlist" : "Added to wishlist"
      );
    } catch (error) {
      toast.error("Failed to update wishlist");
    }
  };

  // Check if in wishlist
  const isInWishlist = (productId: string | number) => {
    return wishlistItems.some(
      (item) => item.productId.toString() === productId.toString()
    );
  };

  // Check if in cart
  const isInCart = (productId: string, productItemId?: string | null) => {
    return cartItems.some((item) => {
      if (productItemId) {
        // variant line
        return (
          item.productId === productId.toString() &&
          item.product_item_id === productItemId.toString()
        );
      }
      // simple product
      return item.productId === productId.toString() && !item.product_item_id;
    });
  };

  // Get cart item
  const getCartItem = (productId: string) => {
    return cartItems.find((item) => item.productId === productId.toString());
  };

  return {
    handleAddToCart,
    handleBuyNow,
    handleUpdateQuantity,
    handleIncrementQuantity,
    handleDecrementQuantity,
    handleRemoveFromCart,
    handleToggleWishlist,
    isInCart,
    isInWishlist,
    getCartItem,
  };
};
