// store/slices/couponSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Coupon {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  expiresAt?: string;
  minOrderAmount?: number;
  appliedAt?: string;
}

interface CouponState {
  current: Coupon | null;
}

const COUPON_STORAGE_KEY = "ecommerce_coupon";

function saveCouponToStorage(coupon: Coupon | null) {
  if (typeof window !== "undefined") {
    if (coupon)
      localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
    else localStorage.removeItem(COUPON_STORAGE_KEY);
  }
}

function loadCouponStorage(): Coupon | null {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(COUPON_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }
  return null;
}

const initialState: CouponState = {
  current: null,
};

const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {
    loadCouponFromStorage: (state) => {
      state.current = loadCouponStorage();
    },
    setCoupon: (state, action: PayloadAction<Coupon>) => {
      const c = { ...action.payload, appliedAt: new Date().toISOString() };
      state.current = c;
      saveCouponToStorage(c);
    },
    removeCoupon: (state) => {
      state.current = null;
      saveCouponToStorage(null);
    },
  },
});

export const { loadCouponFromStorage, setCoupon, removeCoupon } =
  couponSlice.actions;
export default couponSlice.reducer;
