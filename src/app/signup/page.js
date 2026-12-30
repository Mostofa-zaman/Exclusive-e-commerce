"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import allImages from "@/helpers/imageProvider";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { selectIsAuthenticated, setCredentials } from "@/redux/slices/authSlice";

const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function SignupPage() {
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
  } = useForm({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    dispatch(
      setCredentials({
        user: { name: data.name, email: data.email },
      })
    );
    toast("Account created successfully.", "success");
    router.push("/my-account");
  };

  const handleGoogle = () => {
    dispatch(
      setCredentials({
        user: { name: "Google User", email: "google.user@example.com" },
      })
    );
    toast("Signed in with Google (demo).", "success");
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
            <h1 className="text-2xl font-medium font-inter text-black sm:text-3xl md:text-4xl">Create an account</h1>
            <p className="mt-4 text-gray-600">Enter your details below</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  className="w-full border-b border-black/30 py-2 text-sm focus:outline-none focus:border-[#DB4444]"
                  {...register("name")}
                />
                {errors.name && <p className="mt-2 text-xs text-red-500">{errors.name.message}</p>}
              </div>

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
                  autoComplete="new-password"
                  className="w-full border-b border-black/30 py-2 text-sm focus:outline-none focus:border-[#DB4444]"
                  {...register("password")}
                />
                {errors.password && <p className="mt-2 text-xs text-red-500">{errors.password.message}</p>}
              </div>

              <div className="space-y-4">
                <Button type="submit" disabled={isSubmitting} className="!w-full !py-4">
                  {isSubmitting ? "Creating account..." : "Create Account"}
                </Button>

                <button
                  type="button"
                  onClick={handleGoogle}
                  className="w-full cursor-pointer flex items-center justify-center gap-3 rounded border border-black/30 py-4 text-sm font-medium hover:bg-gray-50 transition"
                >
                  <FcGoogle className="text-xl" />
                  Sign up with Google
                </button>
              </div>
            </form>

            <p className="mt-8 text-sm text-gray-600 text-center">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-black underline underline-offset-4">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
