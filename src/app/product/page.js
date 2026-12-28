"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";
import ProductSkeleton from "@/components/common/ProductSkeleton";
import CategorySidebar from "@/components/shop/CategorySidebar";
import ProductGrid from "@/components/shop/ProductGrid";
import { useGetCategoriesQuery } from "@/redux/api/productApi";
import { normalizeCategory } from "@/utils/format";

const DEFAULT_FILTERS = {
  search: "",
  minPrice: "",
  maxPrice: "",
  minRating: "",
  sortBy: "",
};

const normalizeSelectedCategory = (value) => {
  const slug = normalizeCategory(value);
  return slug && slug !== "all" ? slug : "All";
};

const ShopContent = ({ initialCategory, initialSearch }) => {
  const [selectedCategory, setSelectedCategory] = useState(
    normalizeSelectedCategory(initialCategory)
  );
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    search: initialSearch || "",
  });

  const { data: categories, error, isLoading } = useGetCategoriesQuery();

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="py-8 md:py-10">
      <Container>
        <BreadCrumb />

        <div className="flex min-w-0 flex-col justify-between gap-8 lg:flex-row">
          <CategorySidebar
            categoryData={categories}
            error={error}
            isLoading={isLoading}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <ProductGrid
            key={`${selectedCategory}::${JSON.stringify(filters)}`}
            selectedCategory={selectedCategory}
            filters={filters}
            onFiltersChange={setFilters}
            onResetFilters={() => {
              setFilters(DEFAULT_FILTERS);
              setSelectedCategory("All");
            }}
          />
        </div>
      </Container>
    </div>
  );
};

const ShopWithParams = () => {
  const searchParams = useSearchParams();
  const key = searchParams.toString();
  return (
    <ShopContent
      key={key}
      initialCategory={searchParams.get("category") || "All"}
      initialSearch={searchParams.get("search") || ""}
    />
  );
};

export default function Product() {
  return (
    <Suspense
      fallback={
        <Container className="py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </Container>
      }
    >
      <ShopWithParams />
    </Suspense>
  );
}
