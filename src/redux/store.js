import { configureStore } from "@reduxjs/toolkit";
import { ProductApi } from "@/redux/api/productApi";
import { persistMiddleware } from "@/redux/persist";
import cartReducer from "@/redux/slices/cartSlice";
import wishlistReducer from "@/redux/slices/wishlistSlice";
import authReducer from "@/redux/slices/authSlice";
import ordersReducer from "@/redux/slices/ordersSlice";
import toastReducer from "@/redux/slices/toastSlice";

export const store = configureStore({
  reducer: {
    [ProductApi.reducerPath]: ProductApi.reducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    orders: ordersReducer,
    toasts: toastReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ProductApi.middleware, persistMiddleware),
});
