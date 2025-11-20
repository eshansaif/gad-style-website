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

  // Add to cart
  // const handleAddToCart = (product: any, quantity = 1) => {
  //   try {
  //     dispatch(addToCart({ ...product, quantity }));
  //   } catch (error) {
  //     toast.error("Failed to add item to cart");
  //   }
  // };

  // Add to cart – now supports variant (items_values) products
  const handleAddToCart = (product: any, quantity = 1) => {
    try {
      // Detect if variant / items_values chosen
      const hasVariant = !!product.product_item_id;

      const productId = product.id?.toString();
      const productItemId = hasVariant
        ? product.product_item_id?.toString()
        : null;

      // Unique key so each variant acts independently
      const uniqueId = hasVariant ? `${productId}-${productItemId}` : productId;

      // 🧮 Determine correct price
      let basePrice = parseFloat(product.retails_price || 0);

      if (hasVariant && Array.isArray(product.items_values)) {
        const variant = product.items_values.find(
          (v) => v.id.toString() === productItemId
        );
        if (variant && variant.sell_price) {
          basePrice = parseFloat(variant.sell_price);
        }
      }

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
        sell_price: basePrice,
        retails_price: basePrice,
        current_stock:
          product.quantity ??
          product.current_stock ??
          product.product_item?.quantity ??
          0,
        images: product.images || product.image_paths || [],
        attributes: simplifiedAttrs, // 🟢 only selected values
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
