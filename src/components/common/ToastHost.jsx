"use client";

import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { dismissToast } from "@/redux/slices/toastSlice";
import { IoCheckmarkCircle, IoClose, IoWarning, IoInformationCircle } from "react-icons/io5";

const TOAST_DURATION = 3500;

const ToastItem = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const isError = toast.type === "error";
  const isInfo = toast.type === "info";

  return (
    <div
      role="status"
      className="pointer-events-auto flex items-start gap-3 w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-black/10 bg-white px-4 py-3 shadow-xl text-sm"
    >
      <span
        className={`text-lg mt-0.5 ${
          isError ? "text-[#DB4444]" : isInfo ? "text-blue-600" : "text-[#00a854]"
        }`}
      >
        {isError ? (
          <IoWarning />
        ) : isInfo ? (
          <IoInformationCircle />
        ) : (
          <IoCheckmarkCircle />
        )}
      </span>
      <div className="flex-1">
        {toast.title && <p className="font-semibold text-black">{toast.title}</p>}
        <p className="text-gray-700">{toast.message}</p>
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
        className="text-gray-400 hover:text-black cursor-pointer"
      >
        <IoClose />
      </button>
    </div>
  );
};

const ToastHost = () => {
  const toasts = useAppSelector((state) => state.toasts.items);
  const dispatch = useAppDispatch();

  const dismiss = (id) => dispatch(dismissToast(id));

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
      ))}
    </div>
  );
};

export default ToastHost;
