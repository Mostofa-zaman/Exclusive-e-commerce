import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "exclusive.auth.v1";

export const loadAuth = () => {
  if (typeof window === "undefined") return { user: null, token: null };
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    return parsed && parsed.user ? parsed : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
};

export const saveAuth = (auth) => {
  if (typeof window === "undefined") return;
  try {
    if (auth.user) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null },
  reducers: {
    hydrateAuth(state, action) {
      state.user = action.payload?.user || null;
      state.token = action.payload?.token || null;
    },
    setCredentials(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token || `local-${Date.now()}`;
    },
    updateProfile(state, action) {
      if (state.user) state.user = { ...state.user, ...action.payload };
    },
    logout(state) {
      state.user = null;
      state.token = null;
    },
  },
});

export const { hydrateAuth, setCredentials, updateProfile, logout } =
  authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.user);

export default authSlice.reducer;
