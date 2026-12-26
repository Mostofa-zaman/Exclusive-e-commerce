"use client";

import React, { useState } from "react";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import CategorySidebar from "@/components/shop/CategorySidebar";
import ProductGrid from "@/components/shop/ProductGrid";
import { useGetAllProductCategoryListQuery } from "@/redux/api/productApi";

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { data, error, isLoading } = useGetAllProductCategoryListQuery();

  return (
    <div className="py-10">
      <Container>
        <BreadCrumb />

        <div className="flex flex-col lg:flex-row justify-between gap-8">
          <CategorySidebar
            categoryData={data}
            error={error}
            isLoading={isLoading}
            setSelectedCategory={setSelectedCategory}
          />

          <ProductGrid key={selectedCategory} selectedCategory={selectedCategory} />
        </div>
      </Container>
    </div>
  );
}
