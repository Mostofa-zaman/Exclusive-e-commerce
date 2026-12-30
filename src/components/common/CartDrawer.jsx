"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { IoClose, IoTrashOutline } from "react-icons/io5";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  removeFromCart,
  selectCartItems,
  selectCartTotals,
  updateQuantity,
} from "@/redux/slices/cartSlice";
import { formatPrice, getDiscountedPrice } from "@/utils/format";

const CartDrawer = ({ open, onClose }) => {
  const items = useAppSelector(selectCartItems);
  const { subtotal } = useAppSelector(selectCartTotals);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-end">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b px-4 py-4 sm:px-5">
          <h2 className="text-lg font-semibold font-popins">
            Your Cart ({items.reduce((sum, i) => sum + i.quantity, 0)})
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full p-2 hover:bg-gray-100"
          >
            <IoClose className="text-xl" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center gap-4">
              <p className="text-gray-600">Your cart is empty.</p>
              <Link
                href="/product"
                onClick={onClose}
                className="rounded bg-[#DB4444] px-6 py-3 text-white hover:bg-[#c23535]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-3 border-b pb-4">
                <div className="h-20 w-20 shrink-0 rounded bg-[#F5F5F5] p-2">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    {[item.color, item.size].filter(Boolean).join(" / ") || "Standard"}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#DB4444]">
                    {formatPrice(getDiscountedPrice(item))}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center border rounded">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              key: item.key,
                              quantity: item.quantity - 1,
                            })
                          )
                        }
                        className="min-h-11 min-w-11 cursor-pointer px-2.5 py-1 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-3 text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              key: item.key,
                              quantity: item.quantity + 1,
                            })
                          )
                        }
                        className="min-h-11 min-w-11 cursor-pointer px-2.5 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => dispatch(removeFromCart(item.key))}
                      className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-gray-400 hover:text-[#DB4444]"
                    >
                      <IoTrashOutline className="text-lg" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-gray-500">
              Shipping and taxes calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={onClose}
                className="rounded border border-black py-3 text-center text-sm font-medium hover:bg-gray-100"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={onClose}
                className="rounded bg-[#DB4444] py-3 text-center text-sm font-medium text-white hover:bg-[#c23535]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
