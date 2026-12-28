"use client";

import React, { Suspense, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { IoCheckmarkCircle } from "react-icons/io5";
import Container from "@/components/common/Container";
import { formatPrice } from "@/utils/format";

const subscribeToOrder = () => () => {};
const getOrderSnapshot = () => {
  try {
    return sessionStorage.getItem("exclusive.lastOrder");
  } catch {
    return null;
  }
};
const getServerOrderSnapshot = () => null;

const SuccessContent = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const orderData = useSyncExternalStore(
    subscribeToOrder,
    getOrderSnapshot,
    getServerOrderSnapshot
  );
  const order = useMemo(() => {
    try {
      if (!orderData) return null;
      const parsed = JSON.parse(orderData);
      return !orderId || parsed?.id === orderId ? parsed : null;
    } catch {
      return null;
    }
  }, [orderData, orderId]);

  return (
    <Container className="min-w-0 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <IoCheckmarkCircle className="mx-auto text-6xl text-green-600" />
        <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-[#DB4444]">
          Order Confirmed
        </p>
        <h1 className="mt-3 text-3xl md:text-4xl font-semibold font-inter">
          Thank you for your order!
        </h1>
        <p className="mt-4 text-gray-600">
          We&apos;ve received your order and are getting it ready. A confirmation email would be sent in a real store.
        </p>

        <div className="mt-8 min-w-0 rounded-lg border border-black/10 bg-[#FAFAFA] p-4 text-left sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div>
              <p className="text-xs text-gray-500">Order number</p>
              <p className="font-semibold">{order?.id || orderId || "—"}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-gray-500">Total</p>
              <p className="font-semibold text-[#DB4444]">
                {order?.totals ? formatPrice(order.totals.total) : "—"}
              </p>
            </div>
          </div>

          {order?.items?.length ? (
            <ul className="mt-4 space-y-3">
              {order.items.map((item) => (
                <li key={item.key} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 text-sm">
                  <span className="min-w-0 truncate text-gray-700">
                    {item.title} <span className="text-gray-400">x{item.quantity}</span>
                  </span>
                  <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-gray-500">
              Order details are available in your account order history for this browser session.
            </p>
          )}

          {order?.customer?.address && (
            <div className="mt-4 border-t pt-4 text-sm">
              <p className="text-xs text-gray-500 mb-1">Shipping to</p>
              <p className="text-gray-700">{order.customer.name}</p>
              <p className="text-gray-600">{order.customer.address}</p>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/my-account?tab=orders"
            className="inline-flex items-center justify-center rounded border border-black/30 px-8 py-3 text-sm font-medium hover:bg-gray-50 w-full sm:w-auto"
          >
            View Orders
          </Link>
          <Link
            href="/product"
            className="inline-flex items-center justify-center rounded bg-[#DB4444] px-8 py-3 text-sm font-medium text-white hover:bg-[#c23535] w-full sm:w-auto"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<Container className="py-20 text-center text-gray-500">Loading order...</Container>}>
      <SuccessContent />
    </Suspense>
  );
}
