"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaHeart, FaRegHeart, FaTruck } from "react-icons/fa";
import { IoReturnDownBackOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import RatingStars from "@/components/common/RatingStars";
import ErrorState from "@/components/common/ErrorState";
import ProductCard from "@/components/common/ProductCard";
import { useGetProductQuery, useGetProductsQuery } from "@/redux/api/productApi";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";
import { formatPrice, getDiscountedPrice } from "@/utils/format";

const ProductDetails = () => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const { data: product, error, isLoading, refetch } = useGetProductQuery(Number(id));
  const { data: catalog } = useGetProductsQuery({ limit: 100 });

  const dispatch = useAppDispatch();
  const toast = useToast();
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => String(item.id) === String(id))
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [zoomStyle, setZoomStyle] = useState({});
  const [activeTab, setActiveTab] = useState("description");

  if (isLoading) {
    return (
      <Container className="py-10">
        <div className="h-6 w-48 animate-pulse rounded bg-gray-200 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-square animate-pulse rounded-lg bg-gray-200" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="h-6 w-1/3 animate-pulse rounded bg-gray-200" />
            <div className="h-24 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-12">
        <BreadCrumb />
        <ErrorState
          title="Product not found"
          message="This product may have been removed or is temporarily unavailable."
          onRetry={refetch}
        />
      </Container>
    );
  }

  const images = product.images?.length
    ? product.images
    : product.thumbnail
    ? [product.thumbnail]
    : [];
  const activeImage = images[Math.min(activeImageIndex, images.length - 1)];
  const discountedPrice = getDiscountedPrice(product);
  const stock = Number(product.stock ?? 0);
  const outOfStock = stock <= 0;
  const lowStock = stock > 0 && stock <= 5;
  const maxQty = Math.max(1, stock);
  const reviews = product.reviews || [];
  const specs = product.specs || (product.dimensions
    ? {
        Width: product.dimensions.width,
        Height: product.dimensions.height,
        Depth: product.dimensions.depth,
        Weight: product.weight,
        Brand: product.brand,
      }
    : { Brand: product.brand, Category: product.category, SKU: product.sku });

  const relatedProducts = (catalog?.products || [])
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? 1 : 0;
      const bMatch = b.category === product.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 4);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: "scale(1.8)" });
  };

  const handleMouseLeave = () => setZoomStyle({});

  const handleAddToCart = (goToCheckout = false) => {
    if (outOfStock) {
      toast("This product is currently out of stock.", "error");
      return;
    }
    dispatch(
      addToCart({
        product,
        quantity: qty,
        color: selectedColor || product.colors?.[0] || null,
        size: selectedSize || product.sizes?.[0] || null,
      })
    );
    toast(`${qty} × ${product.title} added to your cart.`);
    if (goToCheckout) router.push("/checkout");
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    toast(
      isWishlisted
        ? `${product.title} removed from wishlist.`
        : `${product.title} added to wishlist.`,
      isWishlisted ? "info" : "success"
    );
  };

  return (
    <div className="bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="py-6 md:py-10">
        <div className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* GALLERY */}
          <div className="min-w-0">
            <div
              className="overflow-hidden rounded-lg bg-[#F5F5F5] cursor-zoom-in aspect-square flex items-center justify-center p-6"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={product.title}
                  className="h-full w-full object-contain transition-transform duration-200 ease-in-out"
                  style={zoomStyle}
                />
              ) : (
                <span className="text-gray-400">No image available</span>
              )}
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`cursor-pointer shrink-0 h-20 w-20 rounded-md border-2 bg-[#F5F5F5] p-1 transition ${
                    index === activeImageIndex
                      ? "border-[#DB4444]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} thumbnail ${index + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-semibold font-inter leading-tight">
                {product.title}
              </h1>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`cursor-pointer shrink-0 rounded-full border p-3 transition hover:bg-[#DB4444] hover:text-white ${
                  isWishlisted ? "border-[#DB4444] text-[#DB4444]" : "border-black/15"
                }`}
              >
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>

            <div className="mt-3 flex items-center gap-3 flex-wrap">
              <RatingStars rating={product.rating || 0} />
              <span className="text-sm text-gray-600">
                {product.rating} ({reviews.length || product.reviewsCount || 0} reviews)
              </span>
              {product.brand && (
                <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {product.brand}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-semibold text-[#DB4444]">
                {formatPrice(discountedPrice)}
              </span>
              {product.discountPercentage > 0 && (
                <>
                  <del className="text-lg text-gray-400">
                    {formatPrice(product.price)}
                  </del>
                  <span className="rounded bg-[#DB4444]/10 px-2 py-1 text-xs font-semibold text-[#DB4444]">
                    Save {Math.round(product.discountPercentage)}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-gray-700 leading-relaxed border-b border-black/10 pb-6">
              {product.description}
            </p>

            <div className="mt-6 space-y-5">
              <p className="text-sm">
                {outOfStock ? (
                  <span className="font-semibold text-[#DB4444]">Out of Stock</span>
                ) : lowStock ? (
                  <span className="font-semibold text-[#DB4444]">
                    Hurry up! Only {stock} left in stock
                  </span>
                ) : (
                  <span className="font-medium text-[#00a854]">In Stock</span>
                )}
              </p>

              {product.colors?.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-medium">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        aria-label={`Select color ${color}`}
                        onClick={() => setSelectedColor(color)}
                        className={`h-7 w-7 cursor-pointer rounded-full border border-black/20 transition ${
                          (selectedColor || product.colors[0]) === color
                            ? "ring-2 ring-[#DB4444] ring-offset-2"
                            : ""
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {product.sizes?.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-medium">Size / Edition</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`cursor-pointer rounded border px-4 py-2 text-sm transition ${
                          (selectedSize || product.sizes[0]) === size
                            ? "border-[#DB4444] bg-[#DB4444] text-white"
                            : "border-black/20 hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* QUANTITY + ACTIONS */}
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <div className="flex w-fit items-center rounded border border-black/20">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="cursor-pointer px-4 py-3 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="min-w-10 text-center text-sm font-medium">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((prev) => Math.min(maxQty, prev + 1))}
                    className="cursor-pointer px-4 py-3 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                <Button
                  disabled={outOfStock}
                  onClick={() => handleAddToCart(false)}
                  className="!w-full !px-8 sm:!w-auto"
                >
                  Add To Cart
                </Button>
                <Button
                  disabled={outOfStock}
                  onClick={() => handleAddToCart(true)}
                  className="!w-full !px-8 !bg-black hover:!bg-gray-800 sm:!w-auto"
                >
                  Buy Now
                </Button>
              </div>

              {/* DELIVERY BOX */}
              <div className="rounded-lg border border-black/15 p-4 space-y-4 text-sm">
                <div className="flex gap-3 items-start">
                  <span className="text-xl text-[#DB4444]"><FaTruck /></span>
                  <div>
                    <h4 className="font-medium">Free Delivery</h4>
                    <p className="text-gray-500">
                      Free express delivery on orders over $140
                    </p>
                  </div>
                </div>
                <hr />
                <div className="flex gap-3 items-start">
                  <span className="text-xl text-[#DB4444]"><IoReturnDownBackOutline /></span>
                  <div>
                    <h4 className="font-medium">Return Delivery</h4>
                    <p className="text-gray-500">Free 30 days delivery returns</p>
                  </div>
                </div>
                <hr />
                <div className="flex gap-3 items-start">
                  <span className="text-xl text-[#DB4444]"><IoShieldCheckmarkOutline /></span>
                  <div>
                    <h4 className="font-medium">Secure Checkout</h4>
                    <p className="text-gray-500">Protected payment and buyer guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DESCRIPTION / SPECS / REVIEWS */}
        <div className="mt-16 border-t border-black/10 pt-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-black/10">
            {["description", "specifications", "reviews"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium capitalize transition sm:px-5 ${
                  activeTab === tab
                    ? "border-[#DB4444] text-[#DB4444]"
                    : "border-transparent text-gray-600 hover:text-black"
                }`}
              >
                {tab} {tab === "reviews" && `(${reviews.length})`}
              </button>
            ))}
          </div>

          <div className="py-6 text-sm text-gray-700">
            {activeTab === "description" && (
              <p className="max-w-3xl leading-relaxed">{product.description}</p>
            )}

            {activeTab === "specifications" && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                {Object.entries(specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 rounded bg-[#F5F5F5] px-4 py-3">
                    <dt className="font-medium text-black">{key}</dt>
                    <dd className="text-gray-600 text-right">{String(value ?? "—")}</dd>
                  </div>
                ))}
              </dl>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4 max-w-3xl">
                {reviews.length === 0 ? (
                  <p className="text-gray-500">No reviews yet. Be the first to review this product.</p>
                ) : (
                  reviews.map((review, index) => (
                    <div key={index} className="rounded border border-black/10 p-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <p className="font-semibold text-black">
                          {review.reviewerName || review.user || "Verified Buyer"}
                        </p>
                        <span className="text-xs text-gray-400">
                          {review.date ? String(review.date).slice(0, 10) : ""}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <RatingStars rating={review.rating || 0} />
                        <span className="text-xs text-gray-500">{review.rating}/5</span>
                      </div>
                      <p className="mt-2 text-gray-700">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="mt-10 pb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold font-inter">You May Also Like</h2>
              <Link
                href="/product"
                className="text-sm font-medium text-[#DB4444] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} itemData={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
};

export default ProductDetails;
