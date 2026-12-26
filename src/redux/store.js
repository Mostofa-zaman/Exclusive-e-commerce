import { configureStore } from "@reduxjs/toolkit";
import { ProductApi } from "@/redux/api/productApi";

export const store = configureStore({
  reducer: {
    [ProductApi.reducerPath]: ProductApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ProductApi.middleware),
});
