"use client";

import React from "react";
import ProductCommonLayout from "@/components/common/ProductCommonLayout";
import CategoryCart from "@/components/common/CategoryCart";
import { categorybrowse } from "@/data/catalog";

const Category = () => {
  return (
    <div className="flex flex-col">
      <ProductCommonLayout
        heading={"Categories"}
        description={"Browse By Category"}
        isArrowsTrue={true}
        ProductCard={CategoryCart}
        partialItemShow={6}
        componentData={categorybrowse}
      />
    </div>
  );
};

export default Category;
