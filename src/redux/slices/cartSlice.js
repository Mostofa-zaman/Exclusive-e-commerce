import { createSlice, createSelector } from "@reduxjs/toolkit";
import { calculateOrderTotals } from "@/utils/format";

const STORAGE_KEY = "exclusive.cart.v1";

export const loadCart = () => {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveCart = (items) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage unavailable (private mode / quota) - keep in-memory state.
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    hydrateCart(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addToCart(state, action) {
      const { product, quantity = 1, color = null, size = null } = action.payload;
      if (!product) return;
      const key = `${product.id}::${color || ""}::${size || ""}`;
      const existing = state.items.find((item) => item.key === key);
      const maxStock = product.stock == null ? 99 : Number(product.stock);
      if (maxStock <= 0) return;
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, maxStock);
      } else {
        state.items.push({
          key,
          productId: product.id,
          title: product.title,
          price: product.price,
          discountPercentage: product.discountPercentage || 0,
          thumbnail: product.thumbnail || product.images?.[0] || "",
          slug: product.category || "",
          color,
          size,
          quantity: Math.min(quantity, maxStock),
          stock: maxStock,
        });
      }
    },
    updateQuantity(state, action) {
      const { key, quantity } = action.payload;
      const item = state.items.find((entry) => entry.key === key);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((entry) => entry.key !== key);
        return;
      }
      const maxStock = item.stock == null ? 99 : Number(item.stock);
      item.quantity = Math.min(quantity, maxStock);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.key !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  hydrateCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);
export const selectCartTotals = createSelector([selectCartItems], (items) =>
  calculateOrderTotals(items)
);

export default cartSlice.reducer;
