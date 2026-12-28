"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { logout, selectIsAuthenticated, selectUser, updateProfile } from "@/redux/slices/authSlice";
import { selectOrders } from "@/redux/slices/ordersSlice";
import { formatPrice } from "@/utils/format";
import useHydrated from "@/helpers/useHydrated";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  address: z.string().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).superRefine((value, ctx) => {
  const wantsPasswordChange = Boolean(value.newPassword || value.confirmPassword || value.currentPassword);
  if (!wantsPasswordChange) return;
  if ((value.newPassword || "").length < 6) {
    ctx.addIssue({ code: "custom", path: ["newPassword"], message: "New password must be at least 6 characters" });
  }
  if (value.newPassword !== value.confirmPassword) {
    ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords do not match" });
  }
});

const inputClass =
  "w-full rounded bg-[#F5F5F5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]";

const AccountContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const orders = useAppSelector(selectOrders);
  const activeTab = searchParams.get("tab") === "orders" ? "orders" : "profile";
  const hydrated = useHydrated();

  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/login");
  }, [hydrated, isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    reset({
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }, [user, reset]);

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    dispatch(updateProfile({ name: data.name, email: data.email, address: data.address || "" }));
    toast("Profile updated successfully.", "success");
    reset({ ...data, currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleLogout = () => {
    dispatch(logout());
    toast("You have been logged out.", "info");
    router.push("/");
  };

  if (!hydrated || !isAuthenticated) {
    return <Container className="py-20 text-center text-gray-500">Loading account...</Container>;
  }

  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
        <BreadCrumb />
        <p className="text-sm">
          Welcome! <span className="text-[#DB4444] font-medium">{user?.name}</span>
        </p>
      </Container>

      <Container className="pb-20">
        <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
          <aside>
            <p className="font-medium mb-4">Manage My Account</p>
            <nav className="no-scrollbar flex gap-2 overflow-x-auto pb-1 text-sm lg:flex-col lg:gap-2 lg:overflow-visible lg:pl-4">
              <button
                type="button"
                onClick={() => router.replace("/my-account", { scroll: false })}
                className={`block shrink-0 cursor-pointer whitespace-nowrap rounded px-3 py-2 text-left lg:w-full lg:px-0 lg:py-0 ${activeTab === "profile" ? "text-[#DB4444]" : "text-gray-500 hover:text-black"}`}
              >
                My Profile
              </button>
              <button
                type="button"
                onClick={() => router.replace("/my-account?tab=orders", { scroll: false })}
                className={`block shrink-0 cursor-pointer whitespace-nowrap rounded px-3 py-2 text-left lg:w-full lg:px-0 lg:py-0 ${activeTab === "orders" ? "text-[#DB4444]" : "text-gray-500 hover:text-black"}`}
              >
                My Orders
              </button>
              <Link href="/wishlist" className="block shrink-0 whitespace-nowrap rounded px-3 py-2 text-gray-500 hover:text-black lg:px-0 lg:py-0">
                My Wishlist
              </Link>
            </nav>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 cursor-pointer px-3 py-2 text-sm text-gray-600 hover:text-[#DB4444] lg:mt-8 lg:px-0"
            >
              Log out
            </button>
          </aside>

          <section className="min-w-0 rounded border border-black/5 p-4 shadow-sm sm:p-6 md:p-10">
            {activeTab === "profile" ? (
              <>
                <h1 className="text-xl font-medium text-[#DB4444] mb-6">Edit Your Profile</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm mb-2">Name</label>
                      <input {...register("name")} className={inputClass} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Email</label>
                      <input {...register("email")} type="email" className={inputClass} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Address</label>
                    <input {...register("address")} className={inputClass} placeholder="Your saved address" />
                  </div>

                  <div className="space-y-4">
                    <p className="text-sm font-medium">Password Changes</p>
                    <input
                      {...register("currentPassword")}
                      type="password"
                      placeholder="Current Password (demo)"
                      className={inputClass}
                      autoComplete="current-password"
                    />
                    <input
                      {...register("newPassword")}
                      type="password"
                      placeholder="New Password"
                      className={inputClass}
                      autoComplete="new-password"
                    />
                    {errors.newPassword && <p className="mt-1 text-xs text-red-500">{errors.newPassword.message}</p>}
                    <input
                      {...register("confirmPassword")}
                      type="password"
                      placeholder="Confirm New Password"
                      className={inputClass}
                      autoComplete="new-password"
                    />
                    {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>}
                    <p className="text-xs text-gray-500">Password changes are stored locally for demo purposes only.</p>
                  </div>

                  <div className="flex flex-col-reverse items-stretch justify-end gap-3 sm:flex-row sm:items-center sm:flex-wrap sm:gap-4">
                    <button
                      type="button"
                      onClick={() => reset()}
                      className="w-full cursor-pointer px-6 py-3 text-sm hover:text-[#DB4444] sm:w-auto"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full cursor-pointer rounded bg-[#DB4444] px-10 py-3 text-sm font-medium text-white hover:bg-[#c23535] disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <h1 className="text-xl font-medium text-[#DB4444] mb-6">My Orders</h1>
                {orders.length === 0 ? (
                  <div className="rounded border border-dashed border-black/15 p-8 text-center">
                    <p className="text-gray-600">You haven&apos;t placed any orders yet.</p>
                    <Link href="/product" className="mt-4 inline-block text-[#DB4444] font-medium hover:underline">
                      Start shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <article key={order.id} className="min-w-0 rounded border border-black/10 p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
                          <div>
                            <p className="font-semibold">{order.id}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(order.createdAt).toLocaleString()} · {order.paymentMethod}
                            </p>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="inline-block rounded bg-[#DB4444]/10 px-3 py-1 text-xs font-medium text-[#DB4444]">
                              {order.status}
                            </span>
                            <p className="mt-2 font-semibold">{formatPrice(order.totals?.total || 0)}</p>
                          </div>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {order.items?.map((item) => (
                            <li key={item.key} className="flex min-w-0 items-center justify-between gap-4 text-sm">
                              <span className="min-w-0 truncate text-gray-700">
                                {item.title} <span className="text-gray-400">x{item.quantity}</span>
                              </span>
                              <span className="shrink-0 text-gray-600">{formatPrice((item.price || 0) * (item.quantity || 1))}</span>
                            </li>
                          ))}
                        </ul>
                        {order.customer?.address && (
                          <p className="mt-4 text-xs text-gray-500 border-t pt-3">
                            Ship to: {order.customer.address}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </Container>
    </div>
  );
};

export default function MyAccountPage() {
  return (
    <Suspense fallback={<Container className="py-20 text-center text-gray-500">Loading...</Container>}>
      <AccountContent />
    </Suspense>
  );
}
