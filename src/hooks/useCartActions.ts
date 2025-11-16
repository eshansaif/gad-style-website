"use client"

import { toggleWishlist } from "@/store/slices/wishlistSlice"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import {
  addToCart,
  updateQuantity,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from "../store/slices/cartSlice"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export const useCartActions = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const cartItems = useAppSelector((state) => state.cart.items)
  const wishlistItems = useAppSelector((state) => state.wishlist.items)

  // Add to cart
  const handleAddToCart = (product: any, quantity = 1) => {
    try {
      dispatch(addToCart({ ...product, quantity }))
    } catch (error) {
      toast.error("Failed to add item to cart")
    }
  }

  // Buy now
  const handleBuyNow = (product: any, quantity = 1) => {
    try {
      dispatch(addToCart({ ...product, quantity }))
    } catch (error) {
      toast.error("Failed to proceed to checkout")
    }
  }

  // Update quantity
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    try {
      dispatch(updateQuantity({ productId, quantity }))
    } catch (error) {
      toast.error("Failed to update quantity")
    }
  }

  // Increment
  const handleIncrementQuantity = (productId: number) => {
    try {
      dispatch(incrementQuantity(productId))
    } catch (error) {
      toast.error("Failed to update quantity")
    }
  }

  // Decrement
  const handleDecrementQuantity = (productId: number) => {
    try {
      dispatch(decrementQuantity(productId))
    } catch (error) {
      toast.error("Failed to update quantity")
    }
  }

  // Remove from cart
  const handleRemoveFromCart = (productId: number) => {
    try {
      dispatch(removeFromCart(productId))
      toast.success("Item removed from cart")
    } catch (error) {
      toast.error("Failed to remove item")
    }
  }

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
            product?.image_path ||
            product?.images?.[0] ||
            product?.image ||
            "",
          discount: product.discount,
          brand: product?.brands?.name || product?.brand_name || "",
          addedAt: new Date().toISOString(),
        })
      );

      toast.success(
        alreadyInWishlist ? "Removed from wishlist" : "Added to wishlist"
      );
    } catch (error) {
      toast.error("Failed to update wishlist")
    }
  };

  // Check if in wishlist
  const isInWishlist = (productId: string | number) => {
    return wishlistItems.some(
      (item) => item.productId.toString() === productId.toString()
    );
  };

  // Check if in cart
  const isInCart = (productId: string) => {
    return cartItems.some((item) => item.productId === productId.toString())
  }

  // Get cart item
  const getCartItem = (productId: string) => {
    return cartItems.find((item) => item.productId === productId.toString())
  }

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
  }
}
