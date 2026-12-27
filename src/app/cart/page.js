"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoTrashOutline } from "react-icons/io5";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import EmptyState from "@/components/common/EmptyState";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  removeFromCart,
  selectCartItems,
  selectCartTotals,
  updateQuantity,
} from "@/redux/slices/cartSlice";
import { formatPrice, getDiscountedPrice } from "@/utils/format";

const CartPage = () => {
  const items = useAppSelector(selectCartItems);
  const totals = useAppSelector(selectCartTotals);
  const dispatch = useAppDispatch();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (!code) {
      setCouponMessage("Enter a coupon code.");
      return;
    }
    if (code === "SAVE10") {
      setCouponMessage("Coupon noted! (Demo checkout applies final pricing.)");
    } else {
      setCouponMessage("This coupon is not valid for this demo.");
    }
  };

  return (
    <div className="bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20">
        <h1 className="text-2xl font-semibold font-inter mb-8">Cart</h1>

        {items.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Looks like you haven't added anything to your cart yet."
            actionLabel="Return To Shop"
            actionHref="/product"
          />
        ) : (
          <>
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 rounded bg-white shadow-sm border px-6 py-4 text-sm font-medium">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span className="text-right">Subtotal</span>
            </div>

            <div className="mt-6 space-y-4">
              {items.map((item) => {
                const unitPrice = getDiscountedPrice(item);
                return (
                  <div
                    key={item.key}
                    className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center rounded border bg-white px-4 md:px-6 py-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => dispatch(removeFromCart(item.key))}
                        className="cursor-pointer text-gray-400 hover:text-[#DB4444] shrink-0"
                      >
                        <IoTrashOutline className="text-lg" />
                      </button>
                      <div className="h-16 w-16 shrink-0 rounded bg-[#F5F5F5] p-2">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.productId}`}
                          className="text-sm font-medium hover:text-[#DB4444] line-clamp-2"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-gray-500 mt-1">
                          {[item.color, item.size].filter(Boolean).join(" / ") || "Standard"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:block">
                      <span className="md:hidden text-sm text-gray-500">Price</span>
                      <span className="text-sm">{formatPrice(unitPrice)}</span>
                    </div>

                    <div className="flex items-center justify-between md:block">
                      <span className="md:hidden text-sm text-gray-500">Quantity</span>
                      <div className="inline-flex items-center rounded border border-black/20">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            dispatch(updateQuantity({ key: item.key, quantity: item.quantity - 1 }))
                          }
                          className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                        >
                          −
                        </button>
                        <span className="min-w-10 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            dispatch(updateQuantity({ key: item.key, quantity: item.quantity + 1 }))
                          }
                          className="cursor-pointer px-3 py-2 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end">
                      <span className="md:hidden text-sm text-gray-500">Subtotal</span>
                      <span className="text-sm font-medium">
                        {formatPrice(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-between">
              <Link
                href="/product"
                className="inline-flex items-center justify-center rounded border border-black/30 px-8 py-3 text-sm font-medium hover:bg-gray-50"
              >
                Return To Shop
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <form onSubmit={handleApplyCoupon} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon Code"
                    aria-label="Coupon code"
                    className="w-full rounded border border-black/30 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]"
                  />
                  {couponMessage && (
                    <p className="mt-2 text-xs text-gray-600">{couponMessage}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="cursor-pointer rounded bg-[#DB4444] px-8 py-3 text-sm font-medium text-white hover:bg-[#c23535] self-start"
                >
                  Apply Coupon
                </button>
              </form>

              <div className="rounded border border-black/30 p-6 max-w-md lg:ml-auto w-full">
                <h2 className="text-lg font-medium mb-4">Cart Total</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-3">
                    <span>Subtotal</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <span>Shipping</span>
                    <span>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</span>
                  </div>
                  {totals.savings > 0 && (
                    <div className="flex justify-between border-b pb-3 text-green-700">
                      <span>You save</span>
                      <span>{formatPrice(totals.savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(totals.total)}</span>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Link
                    href="/checkout"
                    className="inline-flex items-center justify-center rounded bg-[#DB4444] px-10 py-3 text-sm font-medium text-white hover:bg-[#c23535]"
                  >
                    Proceed to checkout
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default CartPage;
