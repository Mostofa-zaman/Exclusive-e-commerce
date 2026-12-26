"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { hydratePersistedState } from "@/redux/persist";
import ToastHost from "@/components/common/ToastHost";

export default function ReduxProvider({ children }) {
  useEffect(() => {
    hydratePersistedState(store.dispatch);
  }, []);

  return (
    <Provider store={store}>
      {children}
      <ToastHost />
    </Provider>
  );
}
