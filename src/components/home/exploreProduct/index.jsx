"use client";

import React from "react";
import ProductCommonLayout from "@/components/common/ProductCommonLayout";
import Container from "@/components/common/Container";
import ProductCard from "@/components/common/ProductCard";
import { useGetAllProductQuery } from "@/redux/api/productApi";
import Button from "@/components/common/Button";
import Link from "next/link";

const ExploreProduct = () => {
  const { data, error, isLoading } = useGetAllProductQuery();

  return (
    <section className="w-full overflow-hidden">
      <Container>
        <div className="flex flex-col items-center border-b border-black/10 mb-10 md:mb-14 lg:mb-16">

          <div className="w-full">
            <ProductCommonLayout
              ProductCard={ProductCard}
              heading="Our Products"
              description="Explore Our Products"
              isArrowsTrue={true}
              componentData={data?.products}
              rows={2}
              isLoading={isLoading}
            />
          </div>

          {/* BUTTON */}
          <div
            className="
              w-full
              flex
              justify-center
              items-center

              pt-6 md:pt-8 lg:pt-10
              pb-10 md:pb-14 lg:pb-20

              px-4
            "
          >
            <div
              className="
                w-full
                sm:w-auto

                max-w-[280px]
                sm:max-w-none
              "
            >
              <Link href="/product"><Button>View All Products</Button></Link>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default ExploreProduct;