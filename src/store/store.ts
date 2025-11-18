import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "./services/productsApi";
import { slidersApi } from "./services/slidersApi"; // ✅ import the sliders API
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";
import wishlistReducer from "./slices/wishlistSlice";
import couponReducer from "./slices/couponSlice";
import { searchApi } from "./services/searchApi";
import { categoryProductsApi } from "./services/categoryProductsApi";
import { reviewsApi } from "./services/reviewsApi";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    wishlist: wishlistReducer, // ✅ add the wishlist reducer
    coupon: couponReducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [slidersApi.reducerPath]: slidersApi.reducer, // ✅ add the reducer
    [searchApi.reducerPath]: searchApi.reducer,
    [categoryProductsApi.reducerPath]: categoryProductsApi.reducer,
    [reviewsApi.reducerPath]: reviewsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(
      productsApi.middleware,
      slidersApi.middleware, // ✅ add the middleware
      searchApi.middleware, // ✅ add the middleware
      categoryProductsApi.middleware, // ✅ add the middleware
      reviewsApi.middleware // ✅ add the middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
