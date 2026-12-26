import { createSlice } from "@reduxjs/toolkit";

let nextToastId = 1;

const toastSlice = createSlice({
  name: "toasts",
  initialState: { items: [] },
  reducers: {
    pushToast: {
      reducer(state, action) {
        state.items.push(action.payload);
        if (state.items.length > 4) state.items.shift();
      },
      prepare({ message, type = "success", title = "" }) {
        return {
          payload: { id: nextToastId++, message, type, title },
        };
      },
    },
    dismissToast(state, action) {
      state.items = state.items.filter((toast) => toast.id !== action.payload);
    },
    clearToasts(state) {
      state.items = [];
    },
  },
});

export const { pushToast, dismissToast, clearToasts } = toastSlice.actions;
export const selectToasts = (state) => state.toasts.items;

export default toastSlice.reducer;
