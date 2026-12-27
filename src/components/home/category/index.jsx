"use client";

import React from "react";
import ProductCommonLayout from "@/components/common/ProductCommonLayout";
import CategoryCart from "@/components/common/CategoryCart";
import { categorybrowse } from "@/data/catalog";
import { useGetCategoriesQuery } from "@/redux/api/productApi";
import { normalizeCategory } from "@/utils/format";

const Category = () => {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const availableCategories = new Set(categories.map(normalizeCategory));
  const visibleCategories = categorybrowse.filter((item) =>
    availableCategories.has(normalizeCategory(item.name))
  );

  return (
    <div className="flex flex-col">
      <ProductCommonLayout
        heading={"Categories"}
        description={"Browse By Category"}
        isArrowsTrue={true}
        ProductCard={CategoryCart}
        partialItemShow={6}
        componentData={visibleCategories}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Category;
