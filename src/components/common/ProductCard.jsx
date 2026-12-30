"use client";

import React from "react";
import Link from "next/link";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import allImages from "@/helpers/imageProvider";
import { allIcon } from "@/helpers/IconProvider";
import calculateDiscount from "@/utils/calculateDiscount";
import RatingStars from "@/components/common/RatingStars";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";

const ProductCard = ({ itemData }) => {
  const { gammingImage } = allImages;
  const { eye } = allIcon;
  const dispatch = useAppDispatch();
  const toast = useToast();
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => String(item.id) === String(itemData?.id))
  );

  if (!itemData) return null;

  const discountedPrice = calculateDiscount(
    itemData.price,
    itemData.discountPercentage
  );
  const outOfStock = itemData.stock != null && Number(itemData.stock) <= 0;

  const handleAddToCart = () => {
    if (outOfStock) {
      toast("This product is currently out of stock.", "error");
      return;
    }
    dispatch(addToCart({ product: itemData, quantity: 1 }));
    toast(`${itemData.title} added to your cart.`);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(itemData));
    toast(
      isWishlisted
        ? `${itemData.title} removed from wishlist.`
        : `${itemData.title} added to wishlist.`,
      isWishlisted ? "info" : "success"
    );
  };

  return (
    <div className="group w-full min-w-0 overflow-hidden rounded-lg bg-white p-2 shadow-sm transition-all duration-300 hover:shadow-xl md:p-3">
      {/* IMAGE SECTION */}
      <div className="relative flex aspect-square min-h-0 items-center justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5] px-3 py-5 sm:px-4 sm:py-8 md:aspect-auto md:min-h-[300px] md:py-[55px]">
        {itemData.discountPercentage > 0 && (
          <div className="px-2 md:px-3 py-1 bg-[#DB4444] text-white absolute rounded-[4px] top-3 left-3 text-xs md:text-sm">
            -{Math.round(itemData.discountPercentage)}%
          </div>
        )}

        {outOfStock && (
          <span className="absolute top-3 left-1/2 -translate-x-1/2 rounded bg-black/80 px-2 py-1 text-[11px] text-white">
            Out of Stock
          </span>
        )}

        <div className="flex flex-col absolute right-2 top-2 md:right-[12px] md:top-[12px] gap-y-2 z-10">
          <button
            type="button"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={handleWishlist}
            className={`cursor-pointer bg-white p-2 inline-flex rounded-full hover:bg-gray-200 transition text-base md:text-lg ${
              isWishlisted ? "text-[#DB4444]" : "text-black"
            }`}
          >
            {isWishlisted ? <FaHeart /> : <FaRegHeart />}
          </button>

          <Link
            href={`/product/${itemData.id}`}
            aria-label={`View ${itemData.title}`}
            className="bg-white p-2 inline-flex rounded-full hover:bg-gray-200 transition text-base md:text-lg"
          >
            {eye}
          </Link>
        </div>

        <Link
          href={`/product/${itemData.id}`}
          className="block relative cursor-pointer w-full"
        >
          <figure className="flex w-full justify-center">
            <img
              src={itemData.thumbnail || gammingImage}
              alt={itemData.title || "product"}
              className="h-auto max-h-[150px] w-full max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[180px] md:max-w-[190px]"
            />
          </figure>
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="absolute inset-x-0 bottom-0 flex justify-center items-center py-2.5 md:py-3 bg-black text-white text-sm md:text-base title16PXMedium opacity-100 translate-y-0 md:opacity-0 md:translate-y-full transition-all duration-300 ease-out group-hover:md:opacity-100 group-hover:md:translate-y-0 cursor-pointer disabled:opacity-50"
        >
          {outOfStock ? "Unavailable" : "Add To Cart"}
        </button>
      </div>

      {/* PRODUCT INFO */}
      <div className="mt-4 space-y-2">
        <div>
          <Link href={`/product/${itemData.id}`}>
            <p className="title16PXMedium text-text2 text-sm md:text-base line-clamp-2 min-h-[40px] hover:text-[#DB4444] transition">
              {itemData.title}
            </p>
          </Link>

          <p className="flex items-center flex-wrap gap-x-2 gap-y-1 mt-1">
            <span className="text-secondary2 title16PXMedium text-sm md:text-base">
              ${discountedPrice.toFixed(2)}
            </span>
            {itemData.discountPercentage > 0 && (
              <del className="text-[#00000071] title16PXMedium text-sm md:text-base">
                ${Number(itemData.price || 0).toFixed(2)}
              </del>
            )}
          </p>
        </div>

        <div className="flex items-center gap-x-2 md:gap-x-4 flex-wrap">
          <RatingStars rating={itemData.rating || 0} />
          <span className="title14PXSemiBold text-[#00000071] text-xs md:text-sm">
            ({itemData.reviews?.length || itemData.reviewsCount || 0})
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
