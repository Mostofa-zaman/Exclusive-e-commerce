import {
  hydrateCart,
  loadCart,
  saveCart,
} from "@/redux/slices/cartSlice";
import {
  hydrateWishlist,
  loadWishlist,
  saveWishlist,
} from "@/redux/slices/wishlistSlice";
import {
  hydrateAuth,
  loadAuth,
  saveAuth,
} from "@/redux/slices/authSlice";
import {
  hydrateOrders,
  loadOrders,
  saveOrders,
} from "@/redux/slices/ordersSlice";

const PERSIST_RULES = [
  {
    prefix: "cart/",
    load: loadCart,
    hydrate: hydrateCart,
    save: (state) => saveCart(state.cart.items),
  },
  {
    prefix: "wishlist/",
    load: loadWishlist,
    hydrate: hydrateWishlist,
    save: (state) => saveWishlist(state.wishlist.items),
  },
  {
    prefix: "auth/",
    load: loadAuth,
    hydrate: hydrateAuth,
    save: (state) => saveAuth(state.auth),
  },
  {
    prefix: "orders/",
    load: loadOrders,
    hydrate: hydrateOrders,
    save: (state) => saveOrders(state.orders.items),
  },
];

/** Rehydrate persisted slices from localStorage on the client. */
export const hydratePersistedState = (dispatch) => {
  for (const rule of PERSIST_RULES) {
    const data = rule.load();
    if (data != null) dispatch(rule.hydrate(data));
  }
};

/** Persist the relevant slice whenever one of its actions is dispatched. */
export const persistMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  if (typeof action?.type === "string") {
    for (const rule of PERSIST_RULES) {
      if (action.type.startsWith(rule.prefix)) {
        rule.save(store.getState());
      }
    }
  }
  return result;
};
