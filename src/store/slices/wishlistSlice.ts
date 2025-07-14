import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface WishlistItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  originalPrice?: number
  discount?: number
  category?: string
  brand?: string
  addedAt: string
}

interface WishlistState {
  items: WishlistItem[]
  itemCount: number
}

const initialState: WishlistState = {
  items: [],
  itemCount: 0,
}

// Local storage helpers
const WISHLIST_STORAGE_KEY = "ecommerce_wishlist"

const saveToStorage = (items: WishlistItem[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
  }
}

const loadFromStorage = (): WishlistItem[] => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  }
  return []
}

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    loadWishlistFromStorage: (state) => {
      const savedItems = loadFromStorage()
      state.items = savedItems
      state.itemCount = savedItems.length
    },
    addToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const existingItem = state.items.find((item) => item.productId === action.payload.productId)

      if (!existingItem) {
        const newItem = {
          ...action.payload,
          addedAt: new Date().toISOString(),
        }
        state.items.unshift(newItem)
        state.itemCount = state.items.length
        saveToStorage(state.items)
      }
    },
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.productId !== action.payload)
      state.itemCount = state.items.length
      saveToStorage(state.items)
    },
    toggleWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const existingItemIndex = state.items.findIndex((item) => item.productId === action.payload.productId)

      if (existingItemIndex >= 0) {
        // Remove from wishlist
        state.items.splice(existingItemIndex, 1)
      } else {
        // Add to wishlist
        const newItem = {
          ...action.payload,
          addedAt: new Date().toISOString(),
        }
        state.items.unshift(newItem)
      }

      state.itemCount = state.items.length
      saveToStorage(state.items)
    },
    clearWishlist: (state) => {
      state.items = []
      state.itemCount = 0
      saveToStorage([])
    },
  },
})

export const { loadWishlistFromStorage, addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist } =
  wishlistSlice.actions

export default wishlistSlice.reducer
