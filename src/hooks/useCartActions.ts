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
// import { toggleWishlist } from "../store/slices/wishlistSlice"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
// import { toggleWishlist } from "../store/slices/wishListSlice"

export const useCartActions = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const cartItems = useAppSelector((state) => state.cart.items)
  const wishlistItems = useAppSelector((state) => state.wishlist.items)

  // Add to cart function
  const handleAddToCart = (product: any, quantity = 1) => {
    try {
      dispatch(
        addToCart({
          id: `cart-${product.id}`,
          productId: product.id.toString(),
          name: product.name,
          price: product.retails_price || product.price,
          image: product.image_path || product.image,
          quantity,
        }),
      )
      toast.success(`${product.name} added to cart!`)
    } catch (error) {
      toast.error("Failed to add item to cart")
    }
  }

  // Buy now function
  const handleBuyNow = (product: any, quantity = 1) => {
    try {
      // Add to cart first
      dispatch(
        addToCart({
          id: `cart-${product.id}`,
          productId: product.id.toString(),
          name: product.name,
          price: product.retails_price || product.price,
          image: product.image_path || product.image,
          quantity,
        }),
      )
      // Redirect to checkout
      router.push("/checkout")
      toast.success("Redirecting to checkout...")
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

  // Increment quantity
  const handleIncrementQuantity = (productId: string) => {
    try {
      dispatch(incrementQuantity(productId))
    } catch (error) {
      toast.error("Failed to update quantity")
    }
  }

  // Decrement quantity
  const handleDecrementQuantity = (productId: string) => {
    try {
      dispatch(decrementQuantity(productId))
    } catch (error) {
      toast.error("Failed to update quantity")
    }
  }

  // Remove from cart
  const handleRemoveFromCart = (productId: string) => {
    try {
      dispatch(removeFromCart(productId))
      toast.success("Item removed from cart")
    } catch (error) {
      toast.error("Failed to remove item")
    }
  }

  // Toggle wishlist
  const handleToggleWishlist = (product: any) => {
    try {
      dispatch(
        toggleWishlist({
          id: `wishlist-${product.id}`,
          productId: product.id.toString(),
          name: product.name,
          price: product.retails_price || product.price,
          image: product.image_path || product.image,
          originalPrice: product.originalPrice,
          discount: product.discount,
          category: product.category?.name || product.category_name,
          brand: product.brands?.name || product.brand_name,
          addedAt: new Date().toISOString(),
        }),
      )

      const isInWishlist = wishlistItems.some((item) => item.productId === product.id.toString())
      toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist")
    } catch (error) {
      toast.error("Failed to update wishlist")
    }
  }

  // Check if item is in cart
  const isInCart = (productId: string) => {
    return cartItems.some((item) => item.productId === productId.toString())
  }

  // Check if item is in wishlist
  const isInWishlist = (productId: string) => {
    return wishlistItems.some((item) => item.productId === productId.toString())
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
