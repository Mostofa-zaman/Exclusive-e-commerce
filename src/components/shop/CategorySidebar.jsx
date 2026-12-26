"use client";

import React from "react";

const CategorySidebar = ({
  categoryData = [],
  isLoading = false,
  selectedCategory = "All",
  setSelectedCategory,
}) => {
  return (
    <aside className="w-full lg:w-[20%] shrink-0">
      <h2 className="text-lg md:text-xl font-bold font-poppins pt-2 lg:pt-6">
        Shop by Category
      </h2>

      {isLoading ? (
        <ul className="pt-6 space-y-3">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <li key={index} className="animate-pulse bg-gray-200 h-6 rounded" />
            ))}
        </ul>
      ) : (
        <ul className="pt-4 lg:pt-6 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible no-scrollbar">
          {["All", ...categoryData].map((category) => {
            const active = selectedCategory === category;
            return (
              <li key={category} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer py-2 md:py-3 px-3 rounded text-left font-poppins capitalize transition whitespace-nowrap w-full ${
                    active
                      ? "bg-[#DB4444] text-white font-medium"
                      : "hover:bg-gray-100 text-gray-800"
                  }`}
                >
                  {category.replace(/-/g, " ")}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
};

export default CategorySidebar;
