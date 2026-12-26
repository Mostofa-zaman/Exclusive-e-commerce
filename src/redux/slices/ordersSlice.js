import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "exclusive.orders.v1";

export const loadOrders = () => {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveOrders = (orders) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage errors.
  }
};

const ordersSlice = createSlice({
  name: "orders",
  initialState: { items: [] },
  reducers: {
    hydrateOrders(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    placeOrder(state, action) {
      state.items.unshift(action.payload);
    },
    clearOrders(state) {
      state.items = [];
    },
  },
});

export const { hydrateOrders, placeOrder, clearOrders } = ordersSlice.actions;
export const selectOrders = (state) => state.orders.items;

export default ordersSlice.reducer;
