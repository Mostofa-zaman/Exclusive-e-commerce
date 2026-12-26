import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "exclusive.wishlist.v1";

const normalize = (product) => ({
  id: product.id,
  title: product.title,
  price: product.price,
  discountPercentage: product.discountPercentage || 0,
  rating: product.rating || 0,
  reviews: product.reviews || [],
  category: product.category,
  thumbnail: product.thumbnail || product.images?.[0] || "",
  stock: product.stock,
});

export const loadWishlist = () => {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveWishlist = (items) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors.
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    hydrateWishlist(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addToWishlist(state, action) {
      const product = normalize(action.payload);
      if (!state.items.some((item) => String(item.id) === String(product.id))) {
        state.items.push(product);
      }
    },
    removeFromWishlist(state, action) {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload)
      );
    },
    toggleWishlist(state, action) {
      const product = normalize(action.payload);
      const index = state.items.findIndex(
        (item) => String(item.id) === String(product.id)
      );
      if (index >= 0) state.items.splice(index, 1);
      else state.items.push(product);
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const {
  hydrateWishlist,
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistIds = (state) =>
  state.wishlist.items.map((item) => String(item.id));
export const selectIsWishlisted = (id) => (state) =>
  state.wishlist.items.some((item) => String(item.id) === String(id));

export default wishlistSlice.reducer;
