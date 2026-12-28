"use client";

import React, { useState } from "react";
import ProductCard from "@/components/common/ProductCard";
import ProductSkeleton from "@/components/common/ProductSkeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import FilterBar from "@/components/shop/FilterBar";
import { useGetProductsQuery } from "@/redux/api/productApi";

const PAGE_SIZE = 9;

const parseSort = (value = "") => {
  const [sortBy, order] = value.split(":");
  return { sortBy: sortBy || undefined, order: order || "asc" };
};

const ProductGrid = ({
  selectedCategory = "All",
  filters = { search: "", minPrice: "", maxPrice: "", minRating: "", sortBy: "" },
  onFiltersChange = () => {},
  onResetFilters = () => {},
}) => {
  const [page, setPage] = useState(1);
  const { sortBy, order } = parseSort(filters.sortBy);

  const { data, isLoading, error, refetch } = useGetProductsQuery({
    category: selectedCategory,
    search: filters.search,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    minRating: filters.minRating,
    sortBy,
    order,
    limit: 100,
  });

  const products = data?.products || [];
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const currentProducts = products.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="w-full min-w-0 lg:w-[78%]">
      <FilterBar
        filters={filters}
        onChange={onFiltersChange}
        onReset={onResetFilters}
        resultCount={products.length}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {[...Array(PAGE_SIZE)].map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState
          title="Could not load products"
          message="Please check your connection and try again."
          onRetry={refetch}
        />
      ) : currentProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try a different category or adjust your search and filters."
          actionLabel="Clear Filters"
          onAction={onResetFilters}
        />
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
          {currentProducts.map((item) => (
            <ProductCard key={item.id} itemData={item} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="cursor-pointer px-3 md:px-4 py-2 border text-sm disabled:opacity-40 hover:bg-gray-100"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`cursor-pointer px-3 md:px-4 py-2 border text-sm ${
                  currentPage === i + 1 ? "bg-black text-white" : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="cursor-pointer px-3 md:px-4 py-2 border text-sm disabled:opacity-40 hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
