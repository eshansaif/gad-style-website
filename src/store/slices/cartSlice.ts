import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Cart, CartItem } from "@/types";
import { cartStorage } from "@/lib/localStorage";
import { toast } from "sonner";

const initialState: Cart = {
  items: [],
  total: 0,
  itemCount: 0,
};

const calculateTotals = (
  items: CartItem[]
): { total: number; itemCount: number } => {
  const total = items.reduce(
    (sum, item) => {
      if(item?.discounted_id){
        const currDisIdx = item.quantity_discounts.findIndex(d => d.id === item.discounted_id);
        return sum +  (item.quantity_discounts[currDisIdx].per_unit_price * item.quantity);
      }
     return sum +( item.discount ? item.discount_type === "amount" ? (item.retails_price - item.discount) * item.quantity : (item.retails_price - (item.retails_price * item.discount) / 100)* item.quantity : item.retails_price * item.quantity)
    } ,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { total, itemCount };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    loadCartFromStorage: (state) => {
      const savedCart = cartStorage.get();
      if (savedCart) {
        state.items = savedCart.items;
        state.total = savedCart.total;
        state.itemCount = savedCart.itemCount;
      }
    },
    addToCart: (
      state,
      action: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>
    ) => {
      const { quantity = 1, ...item } = action.payload;
      const existingItem = state.items.find(
        (cartItem) => cartItem.id === item.id
      );
       if ( existingItem && !existingItem.product_item_id) {
        existingItem.quantity += quantity;
      } else if(existingItem && existingItem.product_item_id === item.product_item_id){
        toast.error('already in cart');
        return;
      }
      else {
        state.items.push({ ...item, quantity });
      }

      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;

      cartStorage.set(state);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      console.log(action.payload)
      state.items = state.items.filter(
        (item) => item.product_item_id ? item.product_item_id !== action.payload : item.id !== action.payload
      );

      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;

      cartStorage.set(state);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(
        (cartItem) => cartItem.id === productId
      );

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (cartItem) => cartItem.id !== productId
          );
        } else {
          item.quantity = quantity;
        }

        const totals = calculateTotals(state.items);
        state.total = totals.total;
        state.itemCount = totals.itemCount;

        cartStorage.set(state);
      }
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        (cartItem) => cartItem.id === action.payload
      );
      if (item) {
        item.quantity += 1;
        const totals = calculateTotals(state.items);
        state.total = totals.total;
        state.itemCount = totals.itemCount;
        cartStorage.set(state);
      }
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        (cartItem) => cartItem.id === action.payload
      );
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        const totals = calculateTotals(state.items);
        state.total = totals.total;
        state.itemCount = totals.itemCount;
        cartStorage.set(state);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
      cartStorage.remove();
    },
  },
});

export const {
  loadCartFromStorage,
  addToCart,
  removeFromCart,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
