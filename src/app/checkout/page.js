"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import EmptyState from "@/components/common/EmptyState";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { clearCart, selectCartItems, selectCartTotals } from "@/redux/slices/cartSlice";
import { placeOrder } from "@/redux/slices/ordersSlice";
import { selectUser } from "@/redux/slices/authSlice";
import { formatPrice, getDiscountedPrice } from "@/utils/format";
import useHydrated from "@/helpers/useHydrated";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  company: z.string().optional(),
  address: z.string().min(5, "Street address is required"),
  apartment: z.string().optional(),
  city: z.string().min(2, "City is required"),
  phone: z.string().min(7, "Phone number is required"),
  email: z.string().email("Enter a valid email address"),
  saveInfo: z.boolean().optional(),
  paymentMethod: z.enum(["cod", "card"]),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
}).superRefine((value, ctx) => {
  if (value.paymentMethod === "card") {
    if (!/^\d{12,19}$/.test((value.cardNumber || "").replace(/\s+/g, ""))) {
      ctx.addIssue({ code: "custom", path: ["cardNumber"], message: "Enter a valid card number" });
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test((value.cardExpiry || "").trim())) {
      ctx.addIssue({ code: "custom", path: ["cardExpiry"], message: "Use MM/YY format" });
    }
    if (!/^\d{3,4}$/.test((value.cardCvc || "").trim())) {
      ctx.addIssue({ code: "custom", path: ["cardCvc"], message: "Enter a 3-4 digit CVC" });
    }
  }
});

const inputClass =
  "w-full rounded bg-[#F5F5F5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]";
const labelClass = "block text-sm text-gray-500 mb-2";

const CheckoutPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const items = useAppSelector(selectCartItems);
  const totals = useAppSelector(selectCartTotals);
  const user = useAppSelector(selectUser);
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name || "",
      company: "",
      address: user?.address || "",
      apartment: "",
      city: "",
      phone: "",
      email: user?.email || "",
      saveInfo: true,
      paymentMethod: "cod",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    },
  });

  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (data) => {
    if (items.length === 0) {
      toast("Your cart is empty.", "error");
      return;
    }

    const order = {
      id: `EX-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: "Processing",
      customer: {
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        address: [data.address, data.apartment, data.city].filter(Boolean).join(", "),
        company: data.company || "",
      },
      paymentMethod: data.paymentMethod === "cod" ? "Cash on delivery" : "Card",
      items: items.map((item) => ({
        key: item.key,
        productId: item.productId,
        title: item.title,
        quantity: item.quantity,
        price: getDiscountedPrice(item),
        thumbnail: item.thumbnail,
        color: item.color,
        size: item.size,
      })),
      totals,
    };

    // Simulate a brief processing step for UX realism.
    await new Promise((resolve) => setTimeout(resolve, 500));

    dispatch(placeOrder(order));
    dispatch(clearCart());
    try {
      sessionStorage.setItem("exclusive.lastOrder", JSON.stringify(order));
    } catch {
      // ignore
    }
    toast("Order placed successfully!", "success");
    router.push(`/checkout/success?order=${encodeURIComponent(order.id)}`);
  };

  if (!hydrated) return null;

  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20">
        <h1 className="mb-8 text-2xl font-medium font-inter sm:mb-10 sm:text-3xl">Billing Details</h1>

        {items.length === 0 ? (
          <EmptyState
            title="Nothing to checkout"
            description="Your cart is empty. Add some products before checking out."
            actionLabel="Go Shopping"
            actionHref="/product"
          />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="grid min-w-0 grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-6">
              <div>
                <label className={labelClass}>Full Name<span className="text-[#DB4444]">*</span></label>
                <input {...register("fullName")} className={inputClass} autoComplete="name" />
                {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Company Name</label>
                <input {...register("company")} className={inputClass} autoComplete="organization" />
              </div>

              <div>
                <label className={labelClass}>Street Address<span className="text-[#DB4444]">*</span></label>
                <input {...register("address")} className={inputClass} autoComplete="street-address" />
                {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Apartment, floor, etc. (optional)</label>
                <input {...register("apartment")} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Town/City<span className="text-[#DB4444]">*</span></label>
                <input {...register("city")} className={inputClass} autoComplete="address-level2" />
                {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Phone Number<span className="text-[#DB4444]">*</span></label>
                <input {...register("phone")} className={inputClass} autoComplete="tel" />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Email Address<span className="text-[#DB4444]">*</span></label>
                <input {...register("email")} type="email" className={inputClass} autoComplete="email" />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>

              <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" {...register("saveInfo")} className="mt-1 accent-[#DB4444]" />
                <span>Save this information for faster check-out next time</span>
              </label>
            </div>

            <div className="min-w-0 space-y-6 lg:pt-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.key} className="flex min-w-0 items-center justify-between gap-3 text-sm sm:gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-14 w-14 shrink-0 bg-[#F5F5F5] rounded p-1">
                        <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" />
                      </div>
                      <span className="min-w-0 truncate">
                        {item.title} <span className="text-gray-500">x{item.quantity}</span>
                      </span>
                    </div>
                    <span className="shrink-0">{formatPrice(getDiscountedPrice(item) * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t pt-4">
                <div className="flex justify-between border-b pb-3">
                  <span>Subtotal</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span>Shipping</span>
                  <span>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatPrice(totals.total)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium">Payment Method</p>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <input type="radio" value="card" {...register("paymentMethod")} className="accent-[#DB4444]" />
                  <span>Bank / Card (demo)</span>
                </label>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <input type="radio" value="cod" {...register("paymentMethod")} className="accent-[#DB4444]" />
                  <span>Cash on delivery</span>
                </label>
              </div>

              {paymentMethod === "card" && (
                <div className="rounded border border-black/10 p-4 space-y-4 bg-[#FAFAFA]">
                  <div>
                    <label className={labelClass}>Card Number</label>
                    <input {...register("cardNumber")} placeholder="1234 5678 9012 3456" className={inputClass} inputMode="numeric" />
                    {errors.cardNumber && <p className="mt-1 text-xs text-red-500">{errors.cardNumber.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                    <div>
                      <label className={labelClass}>Expiry (MM/YY)</label>
                      <input {...register("cardExpiry")} placeholder="MM/YY" className={inputClass} />
                      {errors.cardExpiry && <p className="mt-1 text-xs text-red-500">{errors.cardExpiry.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>CVC</label>
                      <input {...register("cardCvc")} placeholder="123" className={inputClass} inputMode="numeric" />
                      {errors.cardCvc && <p className="mt-1 text-xs text-red-500">{errors.cardCvc.message}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Demo only — no real payment is processed.</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded bg-[#DB4444] px-8 py-4 text-sm font-medium text-white hover:bg-[#c23535] disabled:opacity-60 sm:w-auto sm:px-12"
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </form>
        )}
      </Container>
    </div>
  );
};

export default CheckoutPage;
