"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/common/Container";
import { category } from "@/data/catalog";
import { mockCategories } from "@/data/mockProducts";
import { allIcon } from "@/helpers/IconProvider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import allImages from "@/helpers/imageProvider";
import Link from "next/link";
import { useGetCategoriesQuery } from "@/redux/api/productApi";
import { normalizeCategory, slugify } from "@/utils/format";

const Banner = () => {
  const { data: categories } = useGetCategoriesQuery();
  const availableCategories = new Set(
    (categories?.length ? categories : mockCategories).map(normalizeCategory)
  );
  const visibleCategories = category.filter((item) =>
    availableCategories.has(normalizeCategory(item.category))
  );
  const bannerSlides = Array(5).fill(allImages.bannerimg);

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1500,
  };

  return (
    <div className="overflow-hidden pb-8 md:pb-0">
      <Container>
        <div className="flex min-w-0 flex-col items-stretch md:flex-row">
          {/* left part (Sidebar) */}
          <div className="w-full min-w-0 border-b-[1.5px] border-[#00000030] md:h-[517px] md:w-[25%] md:border-b-0 md:border-r-[1.5px] lg:w-[20%]">
            <ul className="pt-4 md:pt-8 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible no-scrollbar">
              {visibleCategories.map((items, id) => (
                <li
                  key={id}
                  className="flex flex-shrink-0 justify-between items-center pr-5 hover:bg-gray-100 transition-all group"
                >
                  <Link
                    href={`/product?category=${encodeURIComponent(slugify(items.category))}`}
                    className="title14PXRegular py-3 md:py-4 px-4 md:px-0 cursor-pointer group-hover:md:pl-5 transition-all whitespace-nowrap"
                  >
                    {items.category}
                  </Link>
                  <span className="hidden md:block">{allIcon.righiangle}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* right part (Slider) */}
          <div className="relative w-full min-w-0 overflow-hidden pt-6 md:w-[75%] md:pl-5 md:pt-11 lg:w-[80%]">
            <Slider {...settings} className="custom-slider">
              {bannerSlides.map((imgSrc, idx) => (
                <div key={idx} className="outline-none">
                  <Link
                    href="/product"
                    aria-label="Shop featured offers"
                    className="relative block aspect-[16/9] w-full min-h-[180px] sm:min-h-0 md:aspect-auto md:h-[473px]"
                  >
                    <Image
                      src={imgSrc}
                      alt={`Banner ${idx + 1}`}
                      fill
                      loading={
                        idx === 0 || idx === bannerSlides.length - 1
                          ? "eager"
                          : "lazy"
                      }
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 960px"
                      className="rounded-md object-cover md:rounded-none"
                    />
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
