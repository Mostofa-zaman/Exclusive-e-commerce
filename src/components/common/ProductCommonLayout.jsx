"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { IoMdArrowBack } from "react-icons/io";
import { IoArrowForward } from "react-icons/io5";

import Heading from "@/components/common/Heading";
import Timer from "@/components/common/Timer";
import ProductSkeleton from "@/components/common/ProductSkeleton";
import EmptyState from "@/components/common/EmptyState";
import Container from "@/components/common/Container";

const Slider = dynamic(() => import("react-slick"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  ),
});

const ProductCommonLayout = ({
  ProductCard = null,
  timeStamp = false,
  timeofOffer = 0,
  isArrowsTrue = false,
  heading = "today's",
  description = "flash sale",
  partialItemShow = 4,
  componentData = [],
  isLoading = false,
  viewButton = false,
  viewAllHref = "/product",
  rows = 1,
}) => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: (componentData?.length || 0) > partialItemShow,
    speed: 500,
    slidesToShow: partialItemShow,
    slidesToScroll: 1,
    rows,
    autoplay: false,
    arrows: false,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: Math.min(partialItemShow, 4), slidesToScroll: 1 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: Math.min(partialItemShow, 3), slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: Math.min(partialItemShow, 2), slidesToScroll: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1, centerMode: false },
      },
    ],
  };

  const hasItems = Boolean(componentData?.length);

  return (
    <section className="mt-12 mb-10 overflow-hidden md:mt-20 md:mb-[60px] lg:mt-[100px]">
      <Container>
          <div className="mb-8 flex min-w-0 flex-col gap-y-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 lg:gap-x-[60px]">
            <Heading title={heading} description={description} />
            {timeStamp && <Timer timeofOffer={timeofOffer} />}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-x-4">
            {isArrowsTrue && hasItems && (
              <div className="flex items-center gap-x-2 md:gap-x-4">
                <button
                  type="button"
                  aria-label="Previous Slide"
                  onClick={() => sliderRef.current?.slickPrev()}
                  className="w-10 h-10 md:w-[46px] md:h-[46px] bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 active:scale-90 cursor-pointer"
                >
                  <IoMdArrowBack className="text-xl" />
                </button>
                <button
                  type="button"
                  aria-label="Next Slide"
                  onClick={() => sliderRef.current?.slickNext()}
                  className="w-10 h-10 md:w-[46px] md:h-[46px] bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 active:scale-90 cursor-pointer"
                >
                  <IoArrowForward className="text-xl" />
                </button>
              </div>
            )}

            {viewButton && (
              <Link
                href={viewAllHref}
                className="bg-[#DB4444] text-sm md:text-base font-medium text-white px-6 md:px-[48px] py-3 md:py-4 rounded hover:bg-[#c23535] transition-colors duration-300"
              >
                View All
              </Link>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : !hasItems ? (
          <EmptyState title="No products to show" />
        ) : (
          <div className="slider-container min-w-0">
            <Slider ref={sliderRef} {...settings}>
              {componentData.map((item) => (
                <div key={item.id || item.key} className="px-2 md:px-3 py-2">
                  {ProductCard ? <ProductCard itemData={item} /> : <ProductSkeleton />}
                </div>
              ))}
            </Slider>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProductCommonLayout;
