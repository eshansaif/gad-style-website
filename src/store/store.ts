import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "./services/productsApi";
import { slidersApi } from "./services/slidersApi"; // ✅ import the sliders API
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [slidersApi.reducerPath]: slidersApi.reducer, // ✅ add the reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(
      productsApi.middleware,
      slidersApi.middleware // ✅ add the middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
