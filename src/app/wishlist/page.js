"use client";

import React from "react";
import Link from "next/link";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import EmptyState from "@/components/common/EmptyState";
import ProductCard from "@/components/common/ProductCard";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import {
  clearWishlist,
  removeFromWishlist,
  selectWishlistItems,
} from "@/redux/slices/wishlistSlice";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { formatPrice, getDiscountedPrice } from "@/utils/format";

const WishlistPage = () => {
  const items = useAppSelector(selectWishlistItems);
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { data } = useGetProductsQuery({ limit: 100 });

  const recommended = (data?.products || [])
    .filter((p) => !items.some((w) => String(w.id) === String(p.id)))
    .slice(0, 4);

  const handleMoveAllToBag = () => {
    if (items.length === 0) return;
    let moved = 0;
    items.forEach((item) => {
      if (item.stock != null && Number(item.stock) <= 0) return;
      dispatch(addToCart({ product: item, quantity: 1 }));
      dispatch(removeFromWishlist(item.id));
      moved += 1;
    });
    toast(
      moved > 0 ? `${moved} item(s) moved to your cart.` : "No in-stock items to move.",
      moved > 0 ? "success" : "error"
    );
  };

  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20">
        <div className="mb-8 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-medium">
            Wishlist <span className="text-gray-500">({items.length})</span>
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="w-full cursor-pointer rounded border border-black/40 px-8 py-3 text-sm font-medium hover:bg-gray-50 sm:w-auto sm:self-auto"
            >
              Move All To Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="Your wishlist is empty"
            description="Save items you love so you can easily find them later."
            actionLabel="Discover Products"
            actionHref="/product"
          />
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.id} className="group min-w-0 overflow-hidden rounded-lg border border-black/10 bg-white">
                <div className="relative bg-[#F5F5F5] p-6 flex items-center justify-center aspect-square">
                  {item.discountPercentage > 0 && (
                    <span className="absolute top-3 left-3 rounded bg-[#DB4444] px-2 py-1 text-xs text-white">
                      -{Math.round(item.discountPercentage)}%
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={`Remove ${item.title} from wishlist`}
                    onClick={() => dispatch(removeFromWishlist(item.id))}
                    className="absolute top-3 right-3 cursor-pointer rounded-full bg-white p-2 text-gray-700 shadow hover:text-[#DB4444]"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                  <Link href={`/product/${item.id}`} className="block">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                    className="h-auto max-h-40 max-w-full w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (item.stock != null && Number(item.stock) <= 0) {
                      toast("This product is currently out of stock.", "error");
                      return;
                    }
                    dispatch(addToCart({ product: item, quantity: 1 }));
                    toast(`${item.title} added to your cart.`);
                  }}
                  className="w-full cursor-pointer bg-black text-white py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition"
                >
                  <FaShoppingCart /> Add To Cart
                </button>
                <div className="p-4">
                  <Link href={`/product/${item.id}`} className="text-sm font-medium hover:text-[#DB4444] line-clamp-2">
                    {item.title}
                  </Link>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[#DB4444] font-semibold">
                      {formatPrice(getDiscountedPrice(item))}
                    </span>
                    {item.discountPercentage > 0 && (
                      <del className="text-sm text-gray-400">
                        {formatPrice(item.price)}
                      </del>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {recommended.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-8 w-4 rounded bg-[#DB4444]" />
                <h2 className="text-lg font-medium">Just For You</h2>
              </div>
              <Link
                href="/product"
                className="w-full rounded border border-black/30 px-8 py-3 text-center text-sm font-medium hover:bg-gray-50 sm:w-auto"
              >
                See All
              </Link>
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recommended.map((item) => (
                <ProductCard key={item.id} itemData={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
};

export default WishlistPage;
