import { Cart } from "../types"


const CART_STORAGE_KEY = "ecommerce-cart"

export const cartStorage = {
  get: (): Cart | null => {
    if (typeof window === "undefined") return null

    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.error("Error reading cart from localStorage:", error)
      return null
    }
  },

  set: (cart: Cart): void => {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch (error) {
      console.error("Error saving cart to localStorage:", error)
    }
  },

  remove: (): void => {
    if (typeof window === "undefined") return

    try {
      localStorage.removeItem(CART_STORAGE_KEY)
    } catch (error) {
      console.error("Error removing cart from localStorage:", error)
    }
  },
}
