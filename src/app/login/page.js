"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import allImages from "@/helpers/imageProvider";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { selectIsAuthenticated, setCredentials } from "@/redux/slices/authSlice";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const { authImage } = allImages;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  useEffect(() => {
    if (isAuthenticated) router.replace("/my-account");
  }, [isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const name = data.email.split("@")[0] || "Customer";
    dispatch(
      setCredentials({
        user: { name: name.charAt(0).toUpperCase() + name.slice(1), email: data.email },
      })
    );
    toast("Welcome back!", "success");
    router.push("/my-account");
  };

  return (
    <section className="overflow-x-clip py-8 sm:py-10 lg:py-16">
      <Container>
        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:min-h-[60vh]">
          <div className="hidden lg:block">
            <Image
              src={authImage}
              alt="Shopping"
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="aspect-[4/5] w-full max-h-[700px] object-cover rounded"
            />
          </div>

          <div className="w-full min-w-0 max-w-md mx-auto lg:mx-0 lg:ml-auto">
            <h1 className="text-2xl font-medium font-inter text-black sm:text-3xl md:text-4xl">Log in to Exclusive</h1>
            <p className="mt-4 text-gray-600">Enter your details below</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full border-b border-black/30 py-2 text-sm focus:outline-none focus:border-[#DB4444]"
                  {...register("email")}
                />
                {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email.message}</p>}
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full border-b border-black/30 py-2 text-sm focus:outline-none focus:border-[#DB4444]"
                  {...register("password")}
                />
                {errors.password && <p className="mt-2 text-xs text-red-500">{errors.password.message}</p>}
              </div>

              <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center sm:flex-wrap">
                <Button type="submit" disabled={isSubmitting} className="!w-full !px-10 sm:!w-auto">
                  {isSubmitting ? "Logging in..." : "Log In"}
                </Button>
                <button
                  type="button"
                  onClick={() => toast("Password reset is not available in this demo.", "info")}
                  className="cursor-pointer text-sm text-[#DB4444] hover:underline"
                >
                  Forget Password?
                </button>
              </div>
            </form>

            <p className="mt-8 text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-medium text-black underline underline-offset-4">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
